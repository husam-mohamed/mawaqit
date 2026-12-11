# Mawaqit · مواقيت

An open agentic website for prayer times, the qibla and the week ahead, for 70 cities,
built to the [Worldwide Agentic Web MVP Profile 0.3](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md).

**Live at <https://husam-mohamed.github.io/mawaqit/>** — GitHub Pages, HTTPS, and every
public file answers with `Access-Control-Allow-Origin: *`, including the `.well-known/`
discovery files (the empty `.nojekyll` file is what keeps Pages from skipping them).
Source: <https://github.com/husam-mohamed/mawaqit>. A mirror runs at
<https://mawaqit-husam.surge.sh/>; that host does not serve dot-directories, so
`.well-known/` answers 404 there.

Entry for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/)
(Cognizant, with the Cognizant AI Lab, MIT Media Lab's NANDA, Mozilla, AWS, UT Austin
and AI Commons). Deadline: 11 January 2027, 16:00 UTC.

## What it does

- **Times for any city and date.** Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha, plus
  Imsak, Islamic midnight and the fasting length, for 70 cities in 25 countries.
- **Seven calculation methods.** Egyptian General Authority of Survey, Muslim World
  League, Umm al-Qura, ISNA, Karachi, Dubai and Diyanet, with standard or Hanafi Asr.
- **The qibla.** Great-circle bearing from true north and the distance to the Kaaba.
- **The week ahead.** Seven days at a glance, from the date you choose.
- **Arabic first.** The page and the assistant both work in Arabic and English, with
  right-to-left layout, and the assistant answers in whichever language you write in.
- **No key needed for the times.** Every number is computed in your browser. The
  assistant needs an LLM provider of your choosing, and only for its own words.

## Why it is an agentic website

The page is a normal website. On top of it, the site publishes a data-only agent network
that runs in the visitor's browser, on the visitor's key, and can call the page's own
functions.

| File | What it is |
| --- | --- |
| `agent-manifest.json` | The site's public index: the network, its front agent, the resolved network definition, the peer policy, the action module and the theme |
| `mawaqit.hocon` | The authored network, in Neuro SAN HOCON. The source of truth |
| `mawaqit.network.json` | The resolved, data-only network the browser loads |
| `links.json` | The peer-link map (empty: this site calls no other site) |
| `agent-mcp.json`, `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json` | Discovery metadata, written by the build |
| `bridge/` | The page other agent websites load to run this network, and the four stateless reads it shares with every origin |
| `runtime/` | nsdeploy's browser runtime (Apache 2.0), copied unchanged from the challenge's `agentify-website` skill |
| `site-actions.js` | The page's operations, registered as `website_*` tools |
| `site.js` | Mounts the assistant in the page |

### The network

Two agents, one front agent:

- **`mawaqit_guide`** answers the visitor. It reads the page, computes a city and a
  date, gives the qibla, and can change the city, date or method the page shows.
- **`trip_planner`** is the specialist the front agent delegates to for a stay of
  several days, or a journey through several places: one row per day, per city.

### The actions

Every action wraps a method on `App.page`, which the page's own buttons also call, so
the assistant and the page can never disagree.

| Tool | Effect | What it does |
| --- | --- | --- |
| `website_get_state` | read | The city, date, method, language, computed times, Hijri date, next prayer and qibla the page is showing |
| `website_list_cities` | read | The 70 cities, their ids, time zones and default methods, and the seven methods |
| `website_prayer_times` | read | Times for one city on one date, in 24-hour and 12-hour form, with the Hijri date and fasting length |
| `website_prayer_times_range` | read | One row per day for up to 31 days |
| `website_qibla` | read | Bearing in degrees and distance in kilometres |
| `website_set_place` | write | Change the city and/or the date on the page |
| `website_set_method` | write | Change the calculation method or the Asr convention |

There is no irreversible action: every change is a city, a date or a method, and the
visitor can undo each one on the page. That is why the site registers no confirmation
dialog.

### Call it from another agent site

`check_partner.mjs` reports every public artifact reachable with CORS, and the bridge
shares four reads with `"*"`: `list_cities`, `prayer_times`, `prayer_times_range` and
`qibla`. They return only what the public page shows, so any origin may ask. The page's
own state and the two writes stay local, because a partner's visitor has no page here to
change.

A site that calls Mawaqit adds:

- `allowed_peers: ["https://<mawaqit-origin>"]` in its manifest;
- `"https://<mawaqit-origin>/mawaqit"` to the calling agent's `tools`;
- that same URL to its `link_labels`, with a name to show on the consent card.

The partner's agent then asks in plain language and gets the times back, computed in its
own visitor's browser.

## How the times are computed

`prayer.js` holds the astronomy: Julian day, the sun's declination and the equation of
time, hour angles for the twilight depths and for the shadow lengths of Asr, with two
refinement passes. Time zones come from the browser's own IANA database through
`Intl.DateTimeFormat`, so daylight saving is right without a table we maintain (Cairo is
UTC+2 in December and UTC+3 in June, and the tests check both).

**Validation.** The tests compare this implementation with the Aladhan API
(`api.aladhan.com`, fetched on 11 December 2026, `school=0`) for five city/date pairs
across three methods. Cairo (Egyptian), Cairo in June, Makkah (Umm al-Qura), London (MWL)
and Jakarta (MWL) all match **to the minute**. Istanbul differs from Diyanet's published
timetable by a few minutes because Diyanet adds a temkin safety margin, which is a
convention, not an astronomical quantity; the site says so on the page.

Where the sun never reaches the twilight angle at that latitude on that date, the time
is `null`, never an estimate, and the page and the agent both say so.

**The Hijri date** is the arithmetic (Kuwaiti) conversion. It can differ by a day from a
moon-sighting calendar, and the page labels it as an estimate.

## Run it locally

```sh
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8080
```

`serve_site.mjs` sends `Access-Control-Allow-Origin: *` on the public agent files, which
a plain `python3 -m http.server` does not.

Then open <http://127.0.0.1:8080/>. To try the assistant, open **AI model settings** in
the assistant section and paste an OpenRouter or Otari key. Nothing is sent before you
save a provider.

Links carry state, so you can share what you are looking at:
`/?city=aswan&lang=ar&date=2027-02-20&method=egypt&asr=standard`.

## Test it

```sh
node --test "tests/*.test.mjs"
node ../agentic-web/skills/agentify-website/scripts/build_network.mjs mawaqit.hocon --manifest agent-manifest.json --check
```

Eleven tests: the five reference comparisons, a null at a high latitude, Hanafi Asr,
daylight saving in two zones, the Hijri conversion, the qibla bearing and distance,
refusals that change nothing, a page change the agent can see, a run of days, the
network's validity and action registry, and a full round trip in which a scripted model
calls `website_prayer_times` and gets the real time back.

## Deploy it

Any static host that sends HTTPS and CORS on the public files works. GitHub Pages does
both, and it is free with no card:

1. Create a public repository and upload these files at the root.
2. Keep the empty `.nojekyll` file: without it, Pages skips the `.well-known/` folder.
3. **Settings → Pages → Source: Deploy from a branch → main / (root) → Save.**
4. The site appears at `https://<user>.github.io/<repo>/`, and the network URL is that
   address plus `mawaqit`, because `agent-manifest.json` sits at the site base.

## What this site does not do

- **No religious rulings.** Not on combining or shortening prayers, not on travel
  concessions, not on delaying a prayer, not on moon sighting. The agent is instructed to
  refuse those and point to a scholar. It gives times, not verdicts.
- **No mosque timetables, no adhan audio, no notifications.** A static site cannot wake
  you.
- **No high-latitude conventions.** When the angle is not reached, the time is not given.
- **No live location by default.** "Use my location" asks the browser once and picks the
  nearest of the 70 cities; nothing is sent anywhere.
- **No analytics, no accounts, no cookies.** The only stored value is the city, method and
  language you last chose, in your own browser.

## Licence

The site's own code is MIT. `runtime/` is nsdeploy's browser runtime, Apache 2.0, see
`runtime/LICENSE.txt`; it is copied unchanged, as the challenge's skill requires.
