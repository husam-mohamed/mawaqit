# Devpost submission text

Paste this into the "text description" field on the submission form. It is the write-up
the judges read, so keep it as it is unless a fact changes.

---

## Mawaqit · مواقيت — prayer times and the qibla, as an open agentic website

Mawaqit is a working agentic website for a very large and very underserved audience: the
world's Muslims, and Arabic speakers first. It gives the five daily prayers, sunrise,
Imsak, Islamic midnight and the fasting length for 70 cities in 25 countries, the qibla
bearing and distance, and the week ahead, and it does all of it in the visitor's browser.

**What makes it agentic.** The page publishes a data-only Neuro SAN network
(`mawaqit.network.json`, authored in `mawaqit.hocon`) that any conforming runtime can
load from another origin. Its front agent, `mawaqit_guide`, answers in Arabic or English
and works through seven registered site actions: it reads the page's state, lists the
cities, computes a city and a date, computes a run of up to 31 days, gives the qibla, and
changes the city, date or calculation method the page is showing. A second agent,
`trip_planner`, takes the multi-day and multi-city work: a stay in Aswan from the 20th to
the 24th becomes one row per day, with the method named on each.

**Two things I think are worth a judge's minute.**

First, the numbers are the site's, not the model's. The times come from the sun's
position, computed in `prayer.js` with the standard declination, equation-of-time and
hour-angle equations, and the browser's own time-zone database, so Cairo moves between
UTC+2 and UTC+3 without a table anyone has to maintain. The agent can only report what a
tool returned. I validated the implementation against the Aladhan API for five
city/date pairs across three methods: Cairo, Makkah, London and Jakarta match to the
minute. Where the sun never reaches the twilight angle, the site returns nothing and says
why, rather than guessing a time someone might pray by.

Second, it refuses to overreach. This is a site people will use for worship, so it gives
no religious rulings at all: not on combining prayers, not on travel concessions, not on
moon sighting. The agent is instructed to say so plainly and point to a scholar, then give
the times without saying what the visitor should do. The Hijri date is labelled as the
arithmetic estimate it is.

**Access.** Arabic is not a translation bolted on: the page lays out right-to-left, the
prayer names carry both scripts, the week table switches to Arabic weekdays and months,
and the assistant answers in whichever language the visitor writes in. The assistant
section, its provider settings and the consent text are bilingual too. A visitor with no
AI key still gets every time on the page, because nothing about the times needs a model.

**Built to the MVP Profile 0.3.** `agent-manifest.json`, a resolved `.network.json`,
`links.json`, the `.well-known/` discovery files, the action bridge, CORS-enabled public
artifacts, BYOK with the key held only in the visitor's browser, and a runtime that loads
the network from the site base. Two agents, seven site actions, no irreversible action and
therefore no confirmation dialog: every change is a city, a date or a method the visitor
can undo on the page. The action bridge shares the four stateless reads (cities, times, a
run of days, qibla) with every origin, so another agent website can call this network and
its own visitor gets the same public times in their own browser; the two writes stay on
the page. Eleven tests run without a network, including a round trip in which
a scripted model calls `website_prayer_times` and gets the real time back.

**What it is not.** No mosque timetables, no adhan audio, no notifications, no accounts,
no analytics, no cookies. A static page cannot wake anyone.

**Try it.** The site is public at the URL in this submission. Change the city, change the
date, switch to العربية, ask the assistant for the qibla from Mansoura, then ask it
whether you may combine Dhuhr and Asr on a journey: it will give you the times and tell
you, honestly, that rulings are not its job.
