# Wix page capture (2026-11-06)

The visible content of every public page on the Wix site, in Hebrew (`he/`) and English (`en/`). It was captured on the day Wix Premium ended, so the site can be rebuilt in Eleventy without Wix.

One file per page and language, named after the Wix slug (`home` is `/` and `/en`). `_menu-footer.md` holds the header, main menu and footer of each language.

`/about-1` (ערכת מנטורים, the mentor kit) is password-protected, so it was not captured. The same goes for `/mentor-info`, which needs a member login.

## How it was captured

- **Text and layout:** taken from the server-rendered HTML of the live pages, read in document order. That order is close to what a visitor sees, top to bottom.
- **Slideshows, videos and vector images:** Wix only renders these in the browser, so they come from the site's published page data (`static.wixstatic.com/sites/<page>.json.z`). English text comes from that file's `translations.en`.
- **Contact form options and the Wix Video app video:** read in a browser.

## Updated 2026-11-23: links point at the new site

So that the pages can be built without Wix ([ticket 5](https://github.com/ADHDoTECH/ADT-website/issues/5)), the links were changed after the capture:

- **Images** point at the copies in `src/media/` (`/media/…`), resized to at most 1600 px wide. [`../media-map.csv`](../media-map.csv) maps every new path to its original Wix URL, Wix folder and name, and lists where each image is used.
- **Videos** point at YouTube, where they are unlisted on the ADHDoTECH channel; the Wix video posters are gone. The pages embed them with `{% youtube "<id>", "<title>" %}` (`eleventy.config.js`). The `events-recording` lecture recording is not on the new site (ticket 11).
- **Documents** point at `src/media/pdf/` (`/media/pdf/…`), as in the table below.
- **The two Pro Galleries on `gallery` and the slideshow on `onpager`** are listed in full. The capture had only the items Wix renders in the page HTML (18 of 100 on `gallery`, 2 of 10 on `onpager`); Wix loads the rest as the visitor scrolls. The full lists come from the Wix Pro Gallery API.
- `qmark-mapping` and `donation-thank-you-page`, which Stage 1 drops, keep their Wix URLs.

## Notation

| In the file | Meaning |
|---|---|
| `---` front matter | `source` URL, the page `<title>`, meta `description` and `og_image` as Wix serves them (several English pages still carry Hebrew titles and descriptions). `og_image` now points at the local copy. |
| `![Image: alt](/media/…)` | An image at that point on the page, in `src/media/`. The text after `Image:` is the alt text Wix has (often just the file name). |
| `(section background)` | The image is the background of the section that follows. |
| `![Vector image: alt](/media/….svg)` | An SVG (logos, illustrations). |
| `[![Image…](…)](link)` | A linked image, such as a social icon or LinkedIn badge. |
| `[Button: label](link)` | A button. |
| `[Document: file name](/media/pdf/….pdf)` | A downloadable file. The text is Wix's file name. |
| `[Video: title — YouTube <id>](https://www.youtube.com/watch?v=<id>)` | An embedded video, now on YouTube. |
| `<!-- gallery N of M (Wix Pro Gallery) … -->` | A photo gallery; every photo follows, once each, in the order Wix shows them. |
| `<!-- slideshow …: slide N of M — title -->` | Each slide of a carousel, in order. Only the first slide shows at a time on the live page. |
| `<!-- … -->` (other comments) | Notes from the capture, such as a translation fault or a field that isn't text. |

Headings keep the level Wix gave them, so some pages start at `##` or use `#` more than once. Text is kept as published, typos included.

## Known oddities on the live site (kept as published)

- **English home testimonials:** slide 3 repeats slide 2's quote, and the "tlv tech" logo slide shows the "הבית של תמר" logo.
- **English contact form:** several labels and dropdown options are still in Hebrew.
- **Menu labels:** the English menu calls the mentor kit "About", the lecture recordings "Resources" and the press page "Projects".
- **Machine-translated names:** the English press page translates "דודי צור" literally in places ("Uncle Tzur", "Duddy Tzur", "David Tzur").
- **Template text:** `qmark-mapping` is all Wix placeholder text. The video players on `events-recording` and `mentoring-program` are titled "Your Video Title" (the `mentoring-program` capture now gives it a real title).
- **Wix Video app video:** the home page video came from the Wix Video app ("ADT- Mentoring program video #2"). The new home page uses "ADT Mentoring program video #1" from YouTube instead.
- **Gallery repeats:** the first gallery on `gallery` shows 9 photos twice; the capture lists them once.
- **Template values:** `donation-thank-you-page` shows template placeholders ("שם התורמ/ת", 0 ₪, donation number 1000).
- **No events:** `blank-1` (Events) is the Wix Events widget, and it currently says there are no events.

## The onpager PDFs in the repo

The 13 PDFs that `onpager` links are in `src/media/pdf/`, unchanged, byte for byte the files Wix serves (added 2026-11-16). On the new site they are at `/media/pdf/<file>`. The `[Document: …]` links in `he/onpager.md` and `en/onpager.md` now point at them; this table maps each Wix URL.

| Wix file (`/_files/ugd/…`) | Wix name | In the repo | Language of the PDF | Linked from |
|---|---|---|---|---|
| `fda54b_f6cc9104c05c4093b47b42a15355ab29.pdf` | Managers Training onepager.-heb.pdf | `managers-training-he.pdf` | Hebrew | he |
| `fda54b_468a3c0e441b4bbc8d5d8eb64734b714.pdf` | ADT lecture onepager-heb.pdf | `lecture-onepager-he.pdf` | Hebrew | he |
| `5cca89_7c7863ae0b1a4c72b9e5034a90cf30f2.pdf` | ADT General One Pager.pdf | `adhdotech-onepager-he.pdf` | Hebrew | he |
| `fda54b_ab48ba507d9c4f419f2f09d7a6e2d267.pdf` | org mapping - onepoager-heb.pdf | `org-mapping-he.pdf` | Hebrew | he |
| `fda54b_c0766f2c63054bea859d48986ad843c1.pdf` | ESG Report_ ADHDoTECH Mentoring Program (2023-2024).pdf | `esg-report-2023-2024-en.pdf` | **English** | he |
| `5cca89_c41ec97dbf294bd49f6e603d67936837.pdf` | ADT - Mentor one pager .pdf | `mentor-onepager-he.pdf` | Hebrew | he |
| `5cca89_77a00c4c34c64754a30b5ff5d6979c26.pdf` | ADT - Mentee one pager .pdf | `mentee-onepager-he.pdf` | Hebrew | he |
| `fda54b_d1bcbb34c08a40008d129e1b974b1282.pdf` | ADT - Managers Training Brochure-eng.pdf | `managers-training-en.pdf` | English | en |
| `5cca89_90ae135bfb674cd1949b689bcfe639ec.pdf` | הרצאת מבוא - ADT.pdf | `intro-lecture-he.pdf` | Hebrew | en |
| `fda54b_9d05847ec20d4e77a90f467d3bba7399.pdf` | ADHDoTECH_EN.pdf | `adhdotech-onepager-en.pdf` | English | en |
| `fda54b_0c2e1caffdb04a0b9787affae803ccbd.pdf` | org mapping - onepoager-eng.pdf | `org-mapping-en.pdf` | English | en |
| `fda54b_c076376dbe4e4ef79616950320e9a010.pdf` | mentoring prog - Mentee 1- eng .pdf | `mentee-onepager-en.pdf` | English | en (twice: its own row and, by mistake, the ESG row) |
| `fda54b_8109b3fe7e42448888dfd1eb1f578dc0.pdf` | mentoring prog - Mentor - eng .pdf | `mentor-onepager-en.pdf` | English | en |

The ESG report is in English, so the English page can link it without an "(in Hebrew)" label.
