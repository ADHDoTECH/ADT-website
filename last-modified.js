// When each page last changed, for the sitemap's <lastmod>: search engines (Bing above all) use
// it to decide which pages to read again. It's the date of the last real change to the page's
// content:
//   - a blog post: its `updated` or `date`, the same as its structured data's dateModified;
//   - any other page: the last commit that changed its source file, or the data it lists
//     (the Past Events, the gallery photos, the blog's posts), whichever is newest.
// A file with changes not yet committed counts from its last save: the site is deployed
// before the change is committed. Outside a git checkout the sitemap has no dates.

import fs from "node:fs";
import { execFileSync } from "node:child_process";

const isoDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : undefined);
const isPost = (url) => /^\/(en\/)?post\//.test(url);
const newest = (...dates) => dates.filter(Boolean).sort().at(-1);

// Every file's last commit date, "YYYY-MM-DD", read from git once per build.
let fileDates;
function dateOf(path) {
  if (!fileDates) {
    fileDates = new Map();
    try {
      // core.quotepath=off: the Hebrew file names of the posts come out as they are.
      const git = (...args) =>
        execFileSync("git", ["-c", "core.quotepath=off", ...args], { encoding: "utf8", maxBuffer: 1 << 26 });
      let date;
      for (const line of git("log", "--format=@%cs", "--name-only", "--no-renames").split("\n")) {
        if (line.startsWith("@")) date = line.slice(1);
        else if (line && !fileDates.has(line)) fileDates.set(line, date);
      }
      for (const entry of git("status", "--porcelain", "-z", "--untracked-files=all").split("\0")) {
        const file = entry.slice(3);
        if (file && fs.existsSync(file)) fileDates.set(file, isoDate(fs.statSync(file).mtime));
      }
    } catch {
      // Not a git checkout: no dates.
    }
  }
  return fileDates.get(path.replace(/^\.\//, ""));
}

// The date for one page of collections.all; `pages` is the whole collection.
export function lastModified(page, pages = []) {
  const d = page.data;
  if (isPost(page.url)) return isoDate(d.updated || page.date);
  const listed = [];
  if (d.listsPastEvents) listed.push(dateOf("src/_data/pastEvents.json"));
  if (/^\/(en\/)?gallery$/.test(page.url)) listed.push(dateOf("src/_data/gallery.json"));
  if (d.layout === "layouts/blog.njk") {
    for (const p of pages) {
      if (isPost(p.url) && p.data.lang === d.lang) listed.push(isoDate(p.data.updated || p.date));
    }
  }
  return newest(dateOf(page.inputPath), ...listed);
}
