# ADHDoTECH website

The public website of ADHDoTECH (www.adhdotech.org), in Hebrew and English. A static [Eleventy](https://www.11ty.dev/) site on Firebase Hosting, project `adt-website-28182`. Claude Code maintains and deploys it from this folder.

- The plan and every decision: map issue https://github.com/ADHDoTECH/ADT-website/issues/1 (GitHub Issues via `gh`).
- Vocabulary: [GLOSSARY.md](GLOSSARY.md) (Stage 1, Past Event, Members Area, Shared Password). Use its terms.
- The folder name ends in a space (`ADT Website `). Quote paths in shell commands.

## Build, preview, deploy

```bash
npm install          # once
npm run build        # clean build into _site/ (needs the Shared Password, see Members Area)
npm start            # Eleventy dev server with live reload, http://localhost:8080
npm run preview      # build, then serve _site/ exactly as Firebase does (clean URLs, redirects, 404), http://localhost:5050
npm run deploy       # build, then firebase deploy --only hosting --project adt-website-28182
```

- Check pages with `npm run preview` before deploying: only it applies `firebase.json` (URLs without `.html`, redirects, the 404 page). `.claude/launch.json` has both servers for the browser preview.
- **Always pass `--project adt-website-28182`** to `firebase` commands (the npm scripts do). A global Firebase CLI setting maps `/` to another project, and it overrides `.firebaserc`.
- The Firebase CLI in this folder is signed in as `david@adhdotech.org`. Never run `firebase login:use` outside this folder: it changes the user's global default.
- Deploy from this machine, then commit and push every change to `main` on GitHub (`git` and `gh` use the `adt-dudi` / `david@adhdotech.org` identity here). There is no automatic deploy.
- After a deploy, open https://adt-website-28182.web.app to check it.
- Google Search Console has the property `https://www.adhdotech.org/` (David is an owner). It is verified by the DNS TXT record `google-site-verification=…` on `adhdotech.org` in Squarespace: never delete that record. Google reads `/sitemap.xml` on its own.
- Google Analytics 4: every page carries the tag for `G-BYRSLC98WH`, the www.adhdotech.org stream the Wix site used, so the history continues (ID in `site.js`, tag in `base.njk`). The Google Ads account linked to it loads through the same tag. It runs only on `www.adhdotech.org` and `adhdotech.org`: local previews and web.app aren't counted. Check it in Analytics → Realtime.
- Cookie banner (`base.njk`, words in `site.js` → `cookies`, styles at the end of `site.css`): nothing from Google loads until the visitor clicks Accept (that's why the font is served from the site); the choice is kept in `localStorage` (`adt-cookie-consent`). "No thanks" removes Google's cookies, and "Cookie settings" in the footer reopens the banner. On localhost the banner works but Analytics never loads; test the full flow on the live site.
- Browser caching (`headers` in `firebase.json`):
  - Pages and PDFs: an hour.
  - Images under `/media/`: 30 days, so a changed image needs a new file name.
  - `site.css` and the fonts: a year. The stylesheet link carries a hash of `site.css` (`versioned` filter in `eleventy.config.js`), so a style change still reaches returning visitors at once.

## How the site is built

- Hebrew is the main language, right-to-left, at the root: `src/about.md` → `/about`.
- English is left-to-right under `/en/`: `src/en/about.md` → `/en/about`.
- Paths keep the Wix paths (`/about`, `/post/<slug>`, `/en/about`). Every page builds to `<path>.html`, and Firebase serves it without `.html` (`cleanUrls`). See `eleventy.config.js`.
- An address with a slash at the end (`/about/`) redirects to the page (`/about`). The first two `redirects` in `firebase.json` do it, and leave the English home page `/en/` alone (Firebase's `trailingSlash` setting would move it to `/en`). The local preview reads these patterns as JavaScript, so write a named group as `(?<name>…)`, not `(?P<name>…)`, or `npm run preview` crashes.
- `lang` and the layout come from the folder: `src/src.11tydata.json` (Hebrew) and `src/en/en.11tydata.json` (English). A page sets only its own front matter: `title`, `description`, and optionally `seoTitle` (the whole `<title>`, used by the home pages) and `image` (the social share image; default the round logo).
- Pages are Markdown with Nunjucks. Lists that repeat a pattern (team, testimonials, service cards, logos, press items, documents, figures) sit in the page's front matter and are rendered by the macros in `src/_includes/components.njk`, e.g. `{% from "components.njk" import people %}` then `{{ people(team) }}`. Wrap Markdown in a `<section class="band">` with a blank line after the opening tag and before the closing one. Buttons: `{% button "<label>", "<href>" %}`.
- The language switch links a page to the page with the same path in the other language (`/about` ↔ `/en/about`). When there is none, it links to the other language's home page. The same pair goes into each page's `hreflang` links and the sitemap, with the Hebrew page as `x-default`.

## Where things belong

| What | Where | URL |
|---|---|---|
| Hebrew page | `src/<wix-path>.md` (home: `src/index.njk`) | `/<wix-path>` |
| English page | `src/en/<wix-path>.md`, same file name as the Hebrew page | `/en/<wix-path>` |
| Blog post | `src/post/<slug>.md`, the slug as on Wix; layout `src/_includes/layouts/post.njk` | `/post/<slug>` |
| Blog authors' one-line bio (shown under the author, and in the BlogPosting data) | `src/_data/authors.json`, keyed by the post's `author`, `he` and `en`, optional `sameAs` profile link. An author not listed gets no bio | – |
| English blog post | `src/en/post/<slug>.md`, the same file name as the Hebrew post | `/en/post/<slug>` |
| Blog list | `src/blog.md`, `src/en/blog.md`; layout `src/_includes/layouts/blog.njk` lists the language's posts, newest first | `/blog`, `/en/blog` |
| Past Events | data: `src/_data/pastEvents.json`, one entry per Past Event, newest first (date, time, title, description and location per language, speakers, image, recording link, Wix slug; `free: true` when entry was free); listed by the events page (`/blank-1`) and Recent Lectures (`/events-recording`). Each entry's old `/event-details/<slug>` redirects to its place in the list (`firebase.json`) | – |
| Gallery photos | data: `src/_data/gallery.json`, the same for both languages. The gallery shows a 480-pixel WebP copy of each photo (`src/media/gallery-thumbs/`) and links the photo. The build makes a missing copy with `cwebp` (`gallery-thumbs.js`; `brew install webp`): commit it with the photo | – |
| Media the pages use (images, PDFs) | `src/media/<Wix folder>/<file>` (Wix's root folder: `src/media/<file>`; Wix stock images: `src/media/wix-stock/`), resized for the web. Partner logos get their `width` and `height` from the file (`image-size.js`). `wix-export/media-map.csv` maps each file to its Wix URL | `/media/...` |
| Videos | unlisted on YouTube (@ADHDoTECH), embedded with `{% youtube "<id>", "<title>" %}` | – |
| Wix page text and layout, as captured | `wix-export/pages/{he,en}/<slug>.md` (links already point at `/media/` and YouTube) | – |
| Members Area pages (the Mentor Kit) | `members-area/<path>.md.enc`, encrypted, at the same `<path>` as under `src/`; see Members Area below | `/about-1`, `/en/about-1` |
| Main menu | `src/_data/nav.js` | – |
| Header and footer words, email, social links | `src/_data/site.js` | – |
| Shared layout (header, menu, language switch, footer) | `src/_includes/layouts/base.njk` | – |
| Styles | `src/assets/site.css` (plain CSS, no framework) | `/assets/site.css` |
| Logo, favicon | `src/assets/` | `/assets/...` |
| Redirects for removed Wix pages | `redirects` in `firebase.json` | – |
| Sitemap for search engines | `src/sitemap.njk`, every page with its other-language page and the date it last changed (`last-modified.js`: a post's `updated` or `date`, any other page's last commit); `src/robots.txt` | `/sitemap.xml` |
| Who ADHDoTECH is, for Answer Engines (legal name, number, description, founder, profiles) | `organization` in `src/_data/site.js`; see GEO below | – |
| Structured data (schema.org JSON-LD) | `structured-data.js`, called in `base.njk`; front matter `faq`, `listsPastEvents` | in each page's `<head>` |
| Facts page: every number the site uses, with its source | `src/adhd-facts.md`, `src/en/adhd-facts.md`; sources in front matter (`sources`) | `/adhd-facts`, `/en/adhd-facts` |
| Summary for AI tools | `src/llms.txt.njk` | `/llms.txt` |
| IndexNow (tells Bing which pages changed) | `indexnow.js`, run by `npm run deploy`; key in `site.js`, served by `src/indexnow-key.njk` | `/<key>.txt` |

- No videos or files over a few MB in git (GitHub rejects files over 100 MB). Videos go on YouTube; the backup of the Wix media the site used is in the ADT - Main shared drive, `Marketing/Marketing New/Website/wix-media-backup` (issue 11).
- Nothing the site uses may point at `wixstatic.com`: copy the file into `src/media/`.
- Contact and Donate are email links to info@adhdotech.org (`site.js`). Stage 1 has no forms, payments or logins.
- Removed Wix pages redirect to the home page of their language (`/` or `/en/`), with a 301 in `firebase.json`.
- `/mentoring` redirects to `/mentoring-program`: a Google Ads ad links to it. Keep it while ads may use it.
- The old Wix PDF addresses (`/_files/ugd/<id>.pdf`, also under `/en/`) redirect to the same PDFs in `/media/pdf/`: Google Ads sitelinks use them. Keep them, and if a PDF is renamed, update its redirect.

## GEO: Answer Engines

The aim is that Answer Engines (ChatGPT, Perplexity, Google's AI Overviews, Gemini, Copilot, Claude) name ADHDoTECH and describe it correctly. The plan and every decision: map issue https://github.com/ADHDoTECH/ADT-website/issues/14.

- **Every crawler may read the site, AI training crawlers included** ([ADR 0001](docs/adr/0001-let-ai-crawlers-read-the-site.md)). Don't add `Disallow` rules to `src/robots.txt`.
- **Structured data** (`structured-data.js`). Every page's `<head>` has schema.org JSON-LD: the organisation (`organization` in `site.js`), the website and the page.
  - Blog posts add a BlogPosting.
  - A page with `faq` in its front matter is an FAQPage, built from its own `###` questions. Use `faq: true` for the whole page, or a list of the `##` headings to read, like the mentoring page's `["שאלות נפוצות"]`. A question added under those headings is included automatically.
  - `listsPastEvents: true` adds every Past Event.
  - `sources` (the facts page) adds each source as a `citation`, and `updated` as `dateModified`.
  - The Members Area and the 404 page get none.
  - After changing it, check a page at https://validator.schema.org (reload the validator between URLs).
- **`/llms.txt`** (`src/llms.txt.njk`): an English summary with links to the main pages in both languages and to the posts, built from front matter. A new main page goes in its `main` list.
- **IndexNow** (`indexnow.js`): `npm run deploy` ends by telling Bing and the other IndexNow engines which pages changed since the last deploy. It keeps page hashes in `.indexnow.json`, which git ignores. `npm run indexnow -- --all` resubmits every page. The key in `site.js` is public by design. If you change it, the key file changes with it.
- **Facts on the site:**
  - legal name קשב-טק (ע״ר), number 580815967
  - active since 2022, registered in April 2025
  - works across Israel, on Zoom and in person
- **Never on the site:**
  - the street address
  - that donations are tax-deductible (there is no section 46 approval)
- **Numbers:** every number on the site comes from the facts page (`/adhd-facts`), with a published source listed there. A new number goes on the facts page first, with its source; other pages say it the same way and link there. The Mentoring Program's results are the data report's (Mentees of cycles 1–3, entry vs exit questionnaire); update them on the facts page and the mentoring page together.
- **Visible text:** David approves every visible text change. The hidden layer doesn't need approval.
- **Measuring:** the baseline is `reports/geo-baseline-2026-12-07.md`. Re-check about 8 weeks after the content changes (issue 22), in a browser with no Google sign-in.

## Members Area

The Mentor Kit (`/about-1`, `/en/about-1`) opens only with the Shared Password (issue 9). The graduates' page Wix had (`/mentor-info`) was dropped and redirects home. `members-area.js` does it all:

- **The repo is public**, so the pages' source is encrypted too: `members-area/<path>.md.enc`. Never commit Members Area text in plain text, here or anywhere else (`wix-export/`, issues, commit messages). Plain-text working copies `members-area/**/*.md` are git-ignored.
- **The Shared Password** is read from the environment variable `SHARED_PASSWORD` or the git-ignored file `.shared-password` on this machine. Never commit it or write it in an issue or chat. David keeps it; it can't be recovered from the repo. Without it `npm run build` (and so preview and deploy) fails, and `npm start` leaves the Members Area out.
- **The build** decrypts the sources in memory, builds them with the layout like any page (`membersArea` is set: `noindex`, left out of the sitemap), then encrypts each built page with StatiCrypt behind a password form (words in `site.js`, `membersArea`). "Remember me" keeps a member signed in on that device until the password changes; it also opens the other language.
- **To edit:** `npm run members:open` (writes the plain-text working copies), edit `members-area/<path>.md`, `npm run members:seal` (re-encrypts and deletes the working copies), then preview, deploy, and commit the `.enc` files. The build stops if a working copy has unsealed changes.
- **To add a page:** write `members-area/<path>.md` like any page (front matter and all), then seal.
- **To change the Shared Password:** `npm run members:password` asks for the new one twice, re-encrypts the sources with it and saves it in `.shared-password`. Then deploy and commit. Members are asked for the new password once.
- `.staticrypt.json` holds the StatiCrypt salt. It is not secret; keep it as it is, or every member's "remember me" ends.
- Images the Members Area uses (`src/media/mentor-kit/`) are ordinary public files: nothing private goes there.
- **The Board Page** (`/board`, `/en/board`; sources `members-area/board.md.enc`, `members-area/en/board.md.enc`) helps board members reach out: ready messages, services, prices and brochures for each kind of contact. It works like the pages above but opens only with the **Board Password** (`BOARD_PASSWORD` or the git-ignored `.board-password`), which must differ from the Shared Password. Set or change it with `npm run members:password -- --board`. Without it `npm run build` fails. `open` and `seal` handle both areas, each with its own password. Its messages link to sections of the site by id: `/org-solutions#lecture`, `#mapping`, `#managers`, `#ambassador`, `#community`, `/mentoring-program#mentees`, `#mentors` and `/adhd-facts#adhdotech-results` (and the same under `/en/`): keep those ids. The page's texts, prices and script are in the encrypted source only: never write them in plain text in the repo.
- **To check:** `npm run preview`, open `/about-1`, and type the password (David types the real one; Claude may check with a throwaway test password on localhost only).

## Look

From the Wix site: the logo (`src/assets/logo.svg`), the Heebo font (Google Fonts' files, served from `src/assets/fonts/`, licence `OFL.txt`) and the logo's colours, defined once in `src/assets/site.css`:
pink `#eb0f8a`, orange `#f3911c`, green `#b7d555`, cyan `#50c2da`, blue `#18539b`.
Pink, orange and green are too light for small text on white: use them for decoration, blue or `--pink-text` (`#c4006f`) for text and buttons.
