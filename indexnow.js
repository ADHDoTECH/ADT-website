// IndexNow: after a deploy, tell Bing and the other IndexNow search engines which pages changed,
// so they read them again soon rather than at their next crawl. `npm run deploy` runs it last.
// It hashes each page in the built sitemap, compares with the hashes from its last run (kept in
// the git-ignored .indexnow.json on this machine), and submits the new and changed pages: all of
// them on the first run. `node indexnow.js --all` submits every page. See CLAUDE.md, GEO.

import fs from "node:fs";
import crypto from "node:crypto";
import site from "./src/_data/site.js";

const STATE = ".indexnow.json";
const submitAll = process.argv.includes("--all");

const sitemap = fs.readFileSync("_site/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// The built file of a page: https://www.adhdotech.org/about -> _site/about.html, / -> _site/index.html.
function fileFor(url) {
  let path = decodeURI(new URL(url).pathname);
  if (path.endsWith("/")) path += "index";
  return `_site${path}.html`;
}

const hash = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const last = !submitAll && fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
const now = Object.fromEntries(urls.map((url) => [url, hash(fileFor(url))]));
const changed = urls.filter((url) => last[url] !== now[url]);

if (!changed.length) {
  console.log("[indexnow] No page changed since the last run.");
} else {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(site.url).host,
      key: site.indexNowKey,
      keyLocation: `${site.url}/${site.indexNowKey}.txt`,
      urlList: changed,
    }),
  });
  if (res.status !== 200 && res.status !== 202) {
    console.error(`[indexnow] Not accepted: HTTP ${res.status} ${await res.text()}`);
    process.exit(1);
  }
  fs.writeFileSync(STATE, JSON.stringify(now, null, 1) + "\n");
  console.log(`[indexnow] Submitted ${changed.length} page(s): HTTP ${res.status}.`);
}
