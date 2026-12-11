# Arbiter Hacks V1 — entry pack

Track: **General** ("Build anything. Any language, any stack, any idea.")
Project: **Mawaqit · مواقيت**
Live site: https://husam-mohamed.github.io/mawaqit/
Repository: https://github.com/husam-mohamed/mawaqit
Deadline: **Monday 21 December 2026, 07:00 Cairo time** (20 December, 9:00pm PST).
Judging: Technical execution 35, Innovation and originality 25, Completeness and polish 25,
Presentation and demo clarity 15. Scored by a panel; no public vote.

## What the entry needs

1. A public code repository: https://github.com/husam-mohamed/mawaqit — done, public,
   MIT for the site's own code.
2. A demo video, 2 to 3 minutes, on YouTube or Vimeo, showing the project working.
3. A written description: what it does, how it was built, what comes next. Draft below.

Solo entries are allowed (teams are 1 to 4), one submission per team, one track only.

## Written description (paste this)

I built this as a first-year law student at Al-Azhar University in Cairo, and I built it
with an AI assistant doing the heavy lifting on the code: the design decisions, the choice
of equations, the checks against a reference implementation and every correction along the
way were made in that conversation, and I can walk through any part of it.

Mawaqit (مواقيت) is a working website that gives the five daily prayers, sunrise, Imsak,
Islamic midnight and the fasting length for 70 cities in 25 countries, the qibla bearing
and distance, and the week ahead — and it does all of it in the visitor's browser, with no
server and no API key.

**The problem.** Roughly 1.9 billion people organise their day around these times, and
almost every site that gives them is either a form that posts to a server, an app that
wants an account, or a page that shows one city and one day. In Arabic-speaking countries
the good ones are rare, and the ones that exist are usually translations of an English
layout.

**How it works.** The astronomy is in `prayer.js`: Julian day, the sun's declination and
the equation of time, hour angles for the twilight depth of each method and the shadow
length of Asr, with two refinement passes. Time zones come from the browser's own IANA
database through `Intl.DateTimeFormat`, so Cairo moves between UTC+2 and UTC+3 without a
table anyone maintains. Seven calculation methods (Egyptian General Authority, Muslim
World League, Umm al-Qura, ISNA, Karachi, Dubai, Diyanet), standard or Hanafi Asr, a
qibla bearing by great-circle formula, and the Hijri date by arithmetic conversion.

I validated the times against the Aladhan API for five city/date pairs across three
methods: Cairo in December and June, Makkah, London and Jakarta all match to the minute.
Where the sun never reaches the twilight angle — London in June, for instance — the site
returns nothing and says why, rather than inventing a time someone might pray by.

**The part I am proudest of.** On top of the page, the site publishes an open agent
network: a JSON manifest, a data-only network definition, and seven operations the page's
own buttons also call, so a visitor can ask in Arabic or English for another city, another
date, the qibla from anywhere, or a whole trip day by day, and the assistant answers from
the site's own numbers rather than from the model's memory. It follows the Worldwide
Agentic Web MVP Profile 0.3, runs entirely on the visitor's own key, and another agent
website can call its four public reads.

**What it refuses to do.** People pray by these numbers, so the site gives no religious
rulings at all: not on combining prayers, not on travel concessions, not on moon sighting.
The assistant says so plainly and points to a scholar, then gives the times without
saying what the visitor should do. The Hijri date is labelled as the arithmetic estimate
it is.

**Built with.** Plain HTML, CSS and JavaScript modules; no framework, no build step, no
dependencies. Eleven tests, run with `node --test`, cover the astronomy against the
reference values, daylight saving in two zones, the Hijri conversion, the qibla, the
refusals, and a round trip in which a scripted model calls the page's own prayer-time
function and gets the real time back.

**Next.** More cities, a month view, and a shared calendar feed. The bigger idea is the
Arabic-first part: the same shape — a page whose numbers are computed in the browser, with
an assistant that can only report what the page computed — fits every daily utility that
people currently get from an app that wants their account.

## Before you submit: be straight about the AI

Arbiter's rules do not ban AI help, and your description above says plainly that an AI
assistant wrote most of the code. Keep that sentence. Watch the video back and make sure
you can explain, in your own words, why the equation of time changes Dhuhr and why a null
Fajr is better than a guessed one: a judge may ask, and "I don't know, the AI did it"
would cost you the technical marks you have already earned.

## Video, 2 to 3 minutes

Record the screen, your own voice, the site open at https://mawaqit-husam.surge.sh/.
Save a free OpenRouter or Otari key in the assistant's **AI model settings** first, so the
chat answers on camera.

> **0:00** "This is Mawaqit, a prayer-time site for 70 cities. Everything on this page is
> computed in the browser from the sun's position: no server, no key, no account."
>
> **0:15** *(change the city to Alexandria, then the date to a week ahead)* "Seven
> calculation methods, the Asr convention of your school, and a week at a glance."
>
> **0:35** *(click العربية)* "Arabic is not a translation layer here: the layout flips to
> right to left, the table takes Arabic weekdays, and the times switch to 24 hours."
>
> **0:50** *(in the chat)* "What time is Maghrib in Alexandria today?" *(the tool call and
> the answer appear)* "The assistant didn't recall that. It called the site's own function
> and read the result — the same function the page's buttons call."
>
> **1:10** "Show Cairo on the page for the 20th of December." *(the page changes)*
>
> **1:25** "I'm in Aswan from the 20th to the 24th: Fajr and Maghrib each day." *(a table
> appears, one row per day)* "A second agent takes the trip work."
>
> **1:45** *(open the browser console or the tests)* "Eleven tests. The times are checked
> against an independent implementation to the minute for Cairo, Makkah, London and
> Jakarta. Where the sun never reaches the twilight angle, the site returns nothing rather
> than guessing."
>
> **2:10** "Can I combine Dhuhr and Asr while travelling?" *(the assistant declines and
> points to a scholar)* "This is deliberate. People pray by these numbers, so the site
> gives times and refuses rulings."
>
> **2:30** "It is also an open agentic website: a manifest, a data-only network, seven
> operations, and other agent sites can call it. That's Mawaqit."

Trim to fit: the rubric gives 15 marks to how clearly the video explains what was built.
