// Eleventy configuration for the ADHDoTECH website.
// Pages build to `<path>.html` files and Firebase serves them without the
// extension (`cleanUrls` in firebase.json), so URLs keep the Wix shape:
// `/about`, `/post/<slug>`, `/en/about`.

import fs from "node:fs";
import crypto from "node:crypto";
import { readPassword, readPages, hashPassword, lockPage, areaOf } from "./members-area.js";
import { structuredData } from "./structured-data.js";
import { lastModified } from "./last-modified.js";
import { makeThumbs, thumbPath } from "./gallery-thumbs.js";
import { imageSize } from "./image-size.js";
import site from "./src/_data/site.js";

export default async function (eleventyConfig) {
  // Small copies of the gallery photos, made before the files are copied (gallery-thumbs.js).
  eleventyConfig.on("eleventy.before", () => makeThumbs());
  // A photo that isn't in gallery.json (and so has no small copy) shows as it is.
  eleventyConfig.addFilter("galleryThumb", (src) =>
    fs.existsSync(`src${thumbPath(src)}`) ? thumbPath(src) : src,
  );
  // An image's width and height, for <img width height> (image-size.js).
  eleventyConfig.addFilter("imageSize", imageSize);

  // Copied to the output as they are.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  // Every page builds to `<file path>.html` (src/about.md -> _site/about.html).
  // A page can still set its own `permalink` in front matter.
  eleventyConfig.addGlobalData("permalink", () => {
    return (data) => `${data.page.filePathStem}.${data.page.outputFileExtension}`;
  });

  // Page URLs without `.html`, matching what Firebase serves.
  eleventyConfig.addUrlTransform((page) => {
    if (page.url.endsWith("/index.html")) {
      return page.url.slice(0, -"index.html".length);
    }
    if (page.url.endsWith(".html")) {
      return page.url.slice(0, -".html".length);
    }
  });

  // The same page in the other language: `/about` <-> `/en/about`.
  // Returns null when that page does not exist (for example a Hebrew-only
  // blog post); the layout then links the language switch to the other home page.
  eleventyConfig.addFilter("counterpart", (url, lang, pages) => {
    const target =
      lang === "he" ? (url === "/" ? "/en/" : `/en${url}`) : url.replace(/^\/en(\/|$)/, "/");
    return (pages || []).some((p) => p.url === target) ? target : null;
  });

  // Marks the menu item for the current page (or a page under it).
  eleventyConfig.addFilter("isCurrent", (href, url) => {
    if (href === url) return true;
    return href !== "/" && href !== "/en/" && url.startsWith(`${href}/`);
  });

  // Plain text with line breaks (a Past Event description) as HTML.
  eleventyConfig.addFilter("nl2br", (text) =>
    escapeAttr(text || "")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br>"),
  );

  // A button link, e.g. {% button "לתוכנית המנטורינג", "/mentoring-program" %}.
  eleventyConfig.addShortcode(
    "button",
    (label, href) => `<a class="button" href="${escapeAttr(href)}">${escapeAttr(label)}</a>`,
  );

  // A page URL as it goes into <link>, <meta> and the sitemap: Hebrew slugs percent-encoded.
  eleventyConfig.addFilter("encodeUrl", (url) => encodeURI(url));

  // "/assets/site.css" -> "/assets/site.css?v=<hash of the file>": browsers cache assets for an
  // hour, so a changed stylesheet gets a new URL and reaches returning visitors at once.
  eleventyConfig.addFilter("versioned", (url) => {
    const hash = crypto.createHash("md5").update(fs.readFileSync("src" + url)).digest("hex");
    return url + "?v=" + hash.slice(0, 8);
  });

  // A file's size for a download link: "/media/pdf/x.pdf" -> "2.1 MB" (or "480 KB").
  eleventyConfig.addFilter("fileSize", (url) => {
    const bytes = fs.statSync("src" + url).size;
    return bytes < 1e6 ? `${Math.round(bytes / 1e3)} KB` : `${(bytes / 1e6).toFixed(1)} MB`;
  });

  // The blog posts of each language, newest first: src/post/ (Hebrew) and src/en/post/ (English).
  // An English post has the same file name as its Hebrew post, so the two pair up by URL.
  const byDateDesc = (a, b) => b.date - a.date;
  eleventyConfig.addCollection("postsHe", (api) =>
    api.getFilteredByGlob("src/post/*.md").sort(byDateDesc),
  );
  eleventyConfig.addCollection("postsEn", (api) =>
    api.getFilteredByGlob("src/en/post/*.md").sort(byDateDesc),
  );

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  // A date in the page's language: "13 באוקטובר 2025" / "13 October 2025".
  // Front-matter dates (date: 2025-10-13) are midnight UTC, so format in UTC.
  eleventyConfig.addFilter("longDate", (date, lang) =>
    new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(date)),
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  // The page at a URL, or undefined: {% set p = collections.all | pageAt("/en/about") %}.
  eleventyConfig.addFilter("pageAt", (pages, url) => (pages || []).find((p) => p.url === url));

  // The page's schema.org JSON-LD for Answer Engines and search engines (structured-data.js).
  eleventyConfig.addFilter("structuredData", (data, pastEvents) => structuredData(data, pastEvents));

  // When a page last changed, for the sitemap (last-modified.js): {{ p | lastModified(collections.all) }}.
  eleventyConfig.addFilter("lastModified", (page, pages) => lastModified(page, pages));

  // A YouTube video, e.g. {% youtube "Xy4zA1i2DpA", "ADT Mentoring program video #1" %}.
  // The site's videos are unlisted on the ADHDoTECH channel; youtube-nocookie.com
  // sets no cookies until the visitor plays the video.
  const escapeAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  eleventyConfig.addShortcode("youtube", (id, title) => {
    if (!/^[\w-]{11}$/.test(id)) throw new Error(`youtube: not a YouTube video id: ${id}`);
    return (
      `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" ` +
      `title="${escapeAttr(title)}" loading="lazy" ` +
      `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
      `referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
    );
  });

  // The Members Area (members-area.js): its pages' sources are encrypted in members-area/.
  // They are decrypted here and built like any other page, then each built page is encrypted
  // with StatiCrypt behind a password form. A build without the Shared Password fails,
  // so a Members Area page is never deployed open; `npm start` just leaves them out.
  const isBuild = (process.env.ELEVENTY_RUN_MODE || "build") === "build";
  const password = readPassword();
  if (!password && isBuild) {
    throw new Error(
      "No Shared Password: set SHARED_PASSWORD or put it in .shared-password (see CLAUDE.md, Members Area).",
    );
  }
  if (!password) console.warn("[members-area] No Shared Password here: the Members Area pages are left out.");
  const membersPages = password ? await readPages(password) : [];

  // The Board Page (/board, /en/board) is locked the same way, with its own Board Password.
  // It is in the main menu, so a build without it fails instead of deploying a dead link.
  const boardPassword = readPassword("board");
  const boardPages = boardPassword ? await readPages(boardPassword, "board") : [];
  if (boardPages.length < 2) {
    const problem = boardPassword
      ? "members-area/board.md.enc and en/board.md.enc are missing"
      : "No Board Password: set BOARD_PASSWORD or put it in .board-password";
    if (isBuild) throw new Error(`${problem} (see CLAUDE.md, Members Area).`);
    console.warn(`[members-area] ${problem}: the Board Page is left out.`);
  }
  membersPages.push(...boardPages);
  for (const p of membersPages) {
    eleventyConfig.addTemplate(p.path, p.content, { membersArea: true });
  }

  eleventyConfig.on("eleventy.after", async ({ results }) => {
    if (!membersPages.length) return;
    const keys = {
      members: password && (await hashPassword(password)),
      board: boardPassword && (await hashPassword(boardPassword)),
    };
    for (const p of membersPages) {
      const area = areaOf(p.path);
      const result = results.find((r) => r.inputPath.replace(/^\.\//, "") === `src/${p.path}`);
      if (!result) {
        if (isBuild) throw new Error(`[members-area] ${p.path} was not built, so it could not be encrypted.`);
        continue; // an incremental rebuild in `npm start` that did not touch this page
      }
      const lang = p.path.startsWith("en/") ? "en" : "he";
      const title = (p.content.match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1] || site.name;
      const locked = await lockPage(
        result.content,
        keys[area],
        { title, ...site[lang].membersArea, ...(area === "board" ? site[lang].boardPage : {}) },
        area,
      );
      fs.writeFileSync(result.outputPath, locked);
    }
    console.log(`[members-area] Encrypted ${membersPages.length} page(s) with StatiCrypt.`);
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
