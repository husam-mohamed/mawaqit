# What you do yourself

The site, the network, the actions, the tests and the write-up are done. Four things are
yours, because they put your name on the entry or need your accounts. Total: about an
hour, and none of it needs a card.

Deadline: **11 January 2027, 18:00 Cairo time (16:00 UTC).** Aim to submit by 9 January
so a mistake has a day to fix.

---

## 1. The site is online, in both places

- **Site:** https://husam-mohamed.github.io/mawaqit/
- **Repository:** https://github.com/husam-mohamed/mawaqit
- Mirror: https://mawaqit-husam.surge.sh/

Checked from outside, with an `Origin` header so the browser rules apply: the page,
`agent-manifest.json`, `mawaqit.network.json`, `links.json`, `runtime/index.js` and
`.well-known/nsdeploy.json` all answer 200 on the GitHub address, and every response
carries `Access-Control-Allow-Origin: *`.

The GitHub account is `husam-mohamed` on h95142714@gmail.com. The password is in the
vault, not in this file; if you want to sign in yourself, use "forgot password" on GitHub
and set your own. An SSH deploy key is on the account, so a push from this workspace needs
no password.

### How the two hosts are set up, if you ever need to redo it

GitHub Pages publishes the `main` branch root of `husam-mohamed/mawaqit`. Keep the empty
`.nojekyll` file: without it, Pages skips the `.well-known/` folder. The surge mirror is
published from this folder with `surge ./ mawaqit-husam.surge.sh`, and the `CORS` file is
what makes that host send the header (it is deliberately not committed to the repository,
because GitHub Pages sends the header itself and a stale `CNAME` file would hijack the
Pages address).

## 2. Record the video (30 minutes)

Rules: **under two minutes**, footage of the project **running in a browser**, **your own
voice explaining it**, uploaded to YouTube as **public**. An AI voice is explicitly not
allowed. Speak in English; if you would rather speak Arabic, add English subtitles,
because all submission materials must be in English or carry an English translation.

Record the screen with the assistant already given a key, so the chat answers on camera.
You need a free OpenRouter key (<https://openrouter.ai>) or an Otari key: open **AI model
settings** in the assistant section, paste it, **Save and start**. Use a key with a low
spend limit.

Script, about 280 words. Read it in your own words, do not read it flat.

> **0:00** "This is Mawaqit: prayer times, the qibla and the week ahead, as an open
> agentic website. Everything on this page is computed in the browser from the sun's
> position. No server, no API key."
>
> **0:12** *(change the city to Alexandria, then the date)* "Seventy cities, seven
> calculation methods, and the Asr convention of your school. Watch the times change."
>
> **0:25** *(click العربية)* "Arabic is not a translation layer. The layout flips to
> right to left, the week table takes Arabic weekdays, and the times read in 24 hours."
>
> **0:38** *(in the chat)* "What time is Maghrib in Alexandria today?" *(show the tool
> call and the answer)* "The agent didn't guess that. It called the site's own action and
> read the result."
>
> **0:55** "Show Cairo on the page for the 20th of December." *(the page changes)* "The
> assistant can change the page, because the page's buttons and the assistant call the
> same functions."
>
> **1:10** "I'm in Aswan from the 20th to the 24th: Fajr and Maghrib each day." *(the
> table appears)* "A second agent handles trips, one row per day, and names the method
> used."
>
> **1:30** "Can I combine Dhuhr and Asr while travelling?" *(the assistant declines and
> points to a scholar)* "This is the part I care about. People pray by these numbers, so
> the site gives times and refuses rulings. Where the sun never reaches the twilight
> angle, it says so instead of inventing a time."
>
> **1:50** "It's built to the MVP Profile 0.3: a manifest, a data-only network, seven site
> actions, and the visitor's own key. Another agent website can load this network and run
> it in its own visitor's browser. That's Mawaqit."

## 3. Take two screenshots

1. The page at desktop width, showing the times, the qibla dial and the week table.
2. The assistant answering one question, with the Arabic or English version visible.

PNG or JPG, straight from your screen.

## 4. Submit on Devpost (10 minutes)

1. <https://cognizant-agenticweb.devpost.com/> → **Join hackathon** (creates a free
   Devpost account if you have none).
2. **Enter a submission.**
3. Fill in:
   - **Project name:** Mawaqit · مواقيت
   - **Tagline:** Prayer times and the qibla for 70 cities, computed in your browser, as
     an open agentic website.
   - **Website URL:** your GitHub Pages (or Netlify) address.
   - **Repository URL:** your public GitHub repository.
   - **Video:** the YouTube link. Check it opens in a private window, so it really is
     public.
   - **Text description:** open `WRITE-UP.md` and paste the part under the line.
   - **Screenshots:** the two from step 3.
   - **Built with:** HTML, CSS, JavaScript, JSON, Neuro SAN HOCON, the nsdeploy browser
     runtime.
   - **Otari:** only if you actually used Mozilla Otari. If you did not, leave it empty
     and do not claim it.
4. Read the preview once, then **Submit**. Submitting is your click, and it is the only
   step that puts your name on the entry.

## If something goes wrong

- **The assistant does not answer:** the key is missing or the provider blocked CORS. In
  the settings pick OpenRouter and approve a key, or paste an Otari key. The page's own
  times work without any key, so the video can still show those.
- **The `.well-known` file 404s:** `.nojekyll` is missing from the repository root.
- **The manifest 404s:** Pages is set to a branch or folder that does not hold the files.
- **You are asked for an age or a country:** the entry is yours; answer truthfully. The
  rules require the age of majority where you live, which in Egypt is 21.
