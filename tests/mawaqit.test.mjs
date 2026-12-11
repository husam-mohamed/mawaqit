// Tests for Mawaqit.
//
// Two things are checked: that the times are right, against an independent
// implementation, and that the agent network can actually reach the page's operations.
//
//   node --test "tests/*.test.mjs"

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { ActionRegistry } from "../runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../runtime/kernel.js";
import { runAgent } from "../runtime/runner.js";
import { TraceBus } from "../runtime/trace.js";
import { StubDocument } from "./stub_document.mjs";
import { StubOption } from "./stub_option.mjs";
import { ScriptedModel } from "./scripted_model.mjs";
import { prayerTimes, timezoneOffsetHours, hijriDate, qiblaBearing, qiblaDistance } from "../prayer.js";

const NETWORK_NAME = "mawaqit";
const BASE = "http://localhost:8080";

// The page's scripts touch the DOM when they load, so give them the same stand-in the
// skill's tests use before importing anything that reads the page.
globalThis.document = StubDocument.fromHtml(
  await readFile(new URL("../index.html", import.meta.url), "utf8"),
  `${BASE}/`,
);
globalThis.Option = StubOption;
// The page translates its fixed labels through one selector the stand-in cannot search
// for, so tell it what that selector matches: nothing, in these tests.
globalThis.document.provide("[data-i18n]", []);
const { registerActions } = await import("../site-actions.js");
const { App } = await import("../app.js");

const minutes = (text) => {
  const [h, m] = text.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Times computed by this site against the same times from the Aladhan API
 * (api.aladhan.com, fetched on 11 December 2026 with school=0): five pairs across
 * three methods (Egyptian, Umm al-Qura, Muslim World League).
 * The values are fixed here so the test needs no network.
 */
const REFERENCE = [
  { name: "Cairo, Egypt (Egyptian General Authority)", city: "cairo", date: "2026-12-11", method: "egypt", expected: { fajr: "05:08", sunrise: "06:41", dhuhr: "11:48", asr: "14:37", maghrib: "16:56", isha: "18:19" } },
  { name: "Cairo, Egypt, longest day", city: "cairo", date: "2026-06-21", method: "egypt", expected: { fajr: "04:08", sunrise: "05:54", dhuhr: "12:57", asr: "16:32", maghrib: "19:59", isha: "21:33" } },
  { name: "Makkah, Saudi Arabia (Umm al-Qura)", city: "makkah", date: "2026-12-11", method: "ummalqura", expected: { fajr: "05:27", sunrise: "06:48", dhuhr: "12:14", asr: "15:19", maghrib: "17:40", isha: "19:10" } },
  { name: "London, United Kingdom (Muslim World League)", city: "london", date: "2026-12-11", method: "mwl", expected: { fajr: "05:52", sunrise: "07:56", dhuhr: "11:54", asr: "13:36", maghrib: "15:51", isha: "17:48" } },
  { name: "Jakarta, Indonesia (Muslim World League)", city: "jakarta", date: "2026-12-11", method: "mwl", expected: { fajr: "04:15", sunrise: "05:31", dhuhr: "11:46", asr: "15:13", maghrib: "18:00", isha: "19:12" } },
];

test("computed times match the reference implementation to the minute", async () => {
  for (const entry of REFERENCE) {
    const result = App.page.computeTimes({ cityId: entry.city, date: entry.date, method: entry.method });
    assert.equal(result.ok, true, `${entry.name} should compute`);
    for (const [key, expected] of Object.entries(entry.expected)) {
      const actual = result.times[key];
      assert.ok(actual, `${entry.name}: ${key} should have a time`);
      const delta = Math.abs(minutes(actual) - minutes(expected));
      assert.ok(delta <= 1, `${entry.name}: ${key} is ${actual}, reference says ${expected}`);
    }
  }
});

test("a twilight angle the sun never reaches is null, not a guess", async () => {
  const result = App.page.computeTimes({ cityId: "london", date: "2026-06-21", method: "mwl" });
  assert.equal(result.ok, true);
  assert.equal(result.times.fajr, null);
  assert.equal(result.times.isha, null);
  assert.ok(result.undefinedTimes.includes("fajr"));
  assert.ok(result.times.dhuhr, "the prayers that are defined are still given");
});

test("the Hanafi Asr is later than the standard Asr", async () => {
  const standard = App.page.computeTimes({ cityId: "cairo", date: "2026-12-11", asr: "standard" });
  const hanafi = App.page.computeTimes({ cityId: "cairo", date: "2026-12-11", asr: "hanafi" });
  assert.ok(minutes(hanafi.times.asr) > minutes(standard.times.asr));
});

test("daylight saving comes from the time zone, not from a table", () => {
  assert.equal(timezoneOffsetHours("Africa/Cairo", 2026, 12, 11), 2);
  assert.equal(timezoneOffsetHours("Africa/Cairo", 2026, 6, 21), 3);
  assert.equal(timezoneOffsetHours("Europe/London", 2026, 12, 11), 0);
  assert.equal(timezoneOffsetHours("Europe/London", 2026, 6, 21), 1);
});

test("the Hijri date matches the arithmetic calendar", () => {
  assert.deepEqual(hijriDate(2026, 12, 11), { year: 1448, month: 7, day: 1 });
  assert.deepEqual(hijriDate(2026, 6, 21), { year: 1448, month: 1, day: 5 });
  assert.deepEqual(hijriDate(2027, 2, 18).month, 9, "18 February 2027 falls in Ramadan");
});

test("the qibla bearing and distance are the known values", () => {
  assert.ok(Math.abs(qiblaBearing(30.0444, 31.2357) - 136.1) < 0.5, "Cairo faces about 136 degrees");
  assert.ok(Math.abs(qiblaBearing(21.4225, 39.8262)) < 0.5, "Makkah itself is zero");
  const km = qiblaDistance(30.0444, 31.2357);
  assert.ok(km > 1250 && km < 1330, `Cairo is about 1290 km from the Kaaba, got ${km}`);
});

test("the page refuses bad input and changes nothing", () => {
  const before = JSON.stringify(App.page.getState());
  const cases = [
    App.page.setCity({ cityId: "atlantis" }),
    App.page.setDate({ date: "2026-02-30" }),
    App.page.setDate({ date: "11/12/2026" }),
    App.page.setMethod({ method: "guesswork" }),
    App.page.setMethod({ asr: "maliki" }),
    App.page.setLanguage({ language: "fr" }),
  ];
  for (const result of cases) {
    assert.equal(result.ok, false, "each of these is refused");
    assert.ok(result.reason.length > 10, "a refusal says why");
  }
  assert.equal(JSON.stringify(App.page.getState()), before, "a refusal leaves the page as it was");
});

test("a page change is visible in the state the agent reads", () => {
  const result = App.page.setCity({ cityId: "aswan" });
  assert.equal(result.ok, true);
  assert.equal(App.page.getState().city.id, "aswan");
  assert.equal(App.page.getState().method.id, "egypt", "a new city brings its own default method");
  App.page.setCity({ cityId: "cairo" });
});

test("a run of days returns one row per day", () => {
  const result = App.page.computeRange({ cityId: "aswan", from: "2026-12-20", days: 5 });
  assert.equal(result.ok, true);
  assert.equal(result.rows.length, 5);
  assert.equal(result.rows[0].date, "2026-12-20");
  assert.equal(result.rows[4].date, "2026-12-24");
  for (const row of result.rows) {
    assert.ok(row.times.fajr && row.times.maghrib);
  }
  assert.equal(App.page.computeRange({ cityId: "aswan", from: "2026-12-20", days: 32 }).ok, false);
});

test("the network validates and every action is registered with no template text left", async () => {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  const network = new AgentNetwork(config, NETWORK_NAME);
  const report = validateNetwork(network);
  assert.deepEqual(report.errors, [], "the published network is valid");
  assert.deepEqual(report.warnings, [], "and it raises no warning");
  assert.equal(network.findFrontMan(), "mawaqit_guide");

  const registry = new ActionRegistry();
  await registerActions({ register: registry.register.bind(registry, { base: BASE, network: NETWORK_NAME }) });
  const registered = registry.catalog({ base: BASE, network: NETWORK_NAME }).map((entry) => entry.name);
  for (const name of manifest.actions.agentTools) {
    assert.ok(registered.includes(name), `${name} is in the manifest and registered`);
  }
  for (const entry of registry.catalog({ base: BASE, network: NETWORK_NAME })) {
    const words = `${entry.description} ${JSON.stringify(entry.inputSchema)}`;
    assert.ok(!words.includes("TODO"), `${entry.name} still has a TODO`);
    assert.ok(!/[<>]\.\.\./.test(words), `${entry.name} still has a placeholder`);
  }
  assert.ok(!JSON.stringify(config).includes("TODO"), "the network has no TODO left");
  assert.equal(manifest.allowed_peers.length, 0, "this site calls no partner sites");
});

test("the front agent reaches the page's times through a website tool", async () => {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  const network = new AgentNetwork(config, NETWORK_NAME);
  const registry = new ActionRegistry();
  await registerActions({ register: registry.register.bind(registry, { base: BASE, network: NETWORK_NAME }) });

  const model = new ScriptedModel([
    { tool: "website_prayer_times", arguments: { cityId: "alexandria", date: "2026-12-11" } },
    { text: "Maghrib in Alexandria is in the result." },
  ]);
  const ctx = {
    network,
    manifest,
    actions: registry,
    baseOrigin: BASE,
    displayOrigin: new URL(BASE).host,
    trace: new TraceBus(),
    isTop: true,
    frontMan: network.findFrontMan(),
    history: [],
    llm: model,
    confirmWebsiteActions: async () => true,
  };
  const result = await runAgent(ctx, ctx.frontMan, "What time is Maghrib in Alexandria on 11 December?", null, []);
  assert.ok(model.toolNames(0).includes("website_prayer_times"), "the tool is offered to the model");
  const receipt = model.toolResults(1)[0];
  assert.equal(receipt.status, "succeeded");
  assert.match(JSON.stringify(receipt), /16:56|maghrib/i, "the tool result carries the real time");
  assert.match(result.text, /Alexandria/);
  const sent = model.calls[0];
  const budget = sent.messages[0].content.length + JSON.stringify(sent.tools).length;
  assert.ok(budget <= 16000, `one model call sends ${budget} characters, over the 16000 budget`);
});
