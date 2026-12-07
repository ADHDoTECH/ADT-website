# Link check: www.adhdotech.org (7 December 2026)

Every page of the live site was crawled from `/sitemap.xml` and from the links on each page. Every link, image, PDF, video and in-page anchor on those pages was opened. The full list is in [link-check-2026-12-07.csv](link-check-2026-12-07.csv).

## Summary

| | Checked | Working | Not working | Check by hand |
|---|---|---|---|---|
| Site pages (Hebrew and English) | 35 | 35 | 0 | 0 |
| Images | 141 | 141 | 0 | 0 |
| PDFs | 13 | 13 | 0 | 0 |
| Styles, scripts, fonts | 3 | 3 | 0 | 0 |
| YouTube videos | 3 | 3 | 0 | 0 |
| Links to other websites | 41 | 25 | 1 (fixed, see below) | 15 |
| In-page anchors (`#…`) | all | all | 0 | 0 |
| Old Wix addresses (Hebrew and `/en/`) | 54 | 54 | 0 | 0 |

## Not working: 1 link, on every page (fixed the same day)

**Footer: "הצהרת נגישות" (accessibility statement) and "תנאי שימוש ותקנון" (terms of use)**
- Link: https://drive.google.com/file/d/1_v6rl0_fm4k40YqIo4aoEQFIt31fI0fW/view
- Problem: the Google Drive file isn't shared publicly. A visitor who isn't signed in to a Google account with access gets Google's sign-in page instead of the document.
- Where: the footer of all 36 pages. Both footer links point to this same file, so "terms of use" opened the accessibility statement.
- Not new: the Wix footer had the same link, so it was already broken there.
- **Fixed (7 December 2026):** both PDFs are now on the site, and each footer link opens its own document:
  - Accessibility statement: https://www.adhdotech.org/media/pdf/accessibility-statement-he.pdf
  - Terms of use: https://www.adhdotech.org/media/pdf/terms-of-use-he.pdf

  Re-checked on the live site: both open, and no page links to the Drive file anymore.

## Check by hand: 15 LinkedIn profiles

LinkedIn shows profiles only to signed-in visitors and refuses automated checks, so these couldn't be confirmed. To check them, open each one while signed in to LinkedIn.

| Profile | On page |
|---|---|
| linkedin.com/in/doronsimhi | About (he, en) |
| linkedin.com/in/guykatsovich | About (he, en) |
| linkedin.com/in/alon-shahak | About (he, en) |
| linkedin.com/in/danielgorlo | About (he, en) |
| linkedin.com/in/davidtsur | About (he, en) |
| linkedin.com/in/einat-levi | About (he, en) |
| linkedin.com/in/limor-rubinstein-2147a218 | About (he, en) |
| linkedin.com/in/maor-zlotzever-0ba34895 | About (he, en) |
| linkedin.com/in/nirit-rosen-45115b6 | About (he, en) |
| linkedin.com/in/shani-azar | About (he, en) |
| linkedin.com/in/tal-bolotin-542b9766 | About (he, en) |
| linkedin.com/in/gil-pantofaro-b003284 | Mentoring program (he, en) |
| linkedin.com/in/hallel-levi-qa-web | Mentoring program (he, en) |
| linkedin.com/in/polagershon | Mentoring program (he, en) |
| linkedin.com/in/racheli-ben-zvi-84a8581 | Mentoring program (he, en) |

Two About-page links use `http://` rather than `https://` (`doronsimhi`, `guykatsovich`). They still work, because LinkedIn redirects them. The two LinkedIn company pages (ADHDoTECH's, in the footer, and one on the About page) opened normally.

## Flagged by the automatic check, but working

- **Facebook group** (footer): Facebook refuses automated requests, but the group opens in a browser.
- **Two research references** (doi.org) in the post "מהי הפרעת קשב (ADHD) ומה הקשר לקומורבידיות" (he, en): both DOIs are registered and lead to the publishers' pages (Wiley, SAGE), which refuse automated requests.

## Not covered

- **Inside the Mentor Kit:** the Members Area content (`/about-1`, `/en/about-1`) is encrypted, so its links can only be checked by someone with the Shared Password. The page itself loads.
- **Email links:** each one opens an email to info@adhdotech.org, with a subject line. Whether mail arrives wasn't tested here; it was confirmed at the domain switch.
