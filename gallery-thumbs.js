// Gallery thumbnails. The galleries (src/_data/gallery.json) show each photo small and link it
// full size, so a page loads a 480-pixel-wide WebP copy instead of the photo itself:
// /media/pictures/a.jpg -> /media/gallery-thumbs/pictures/a.webp.
// Before each build, any photo without one gets it (with cwebp: `brew install webp`).
// Commit the new files with the photo.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const WIDTH = 480; // the widest gallery cell is about 240 CSS pixels: twice that for sharp screens
const QUALITY = 75;

export function thumbPath(src) {
  return src.replace(/^\/media\//, "/media/gallery-thumbs/").replace(/\.[^./]+$/, ".webp");
}

export function makeThumbs(galleryFile = "src/_data/gallery.json") {
  const gallery = JSON.parse(fs.readFileSync(galleryFile, "utf8"));
  const photos = new Set(
    Object.entries(gallery)
      .filter(([key]) => !key.startsWith("_"))
      .flatMap(([, list]) => list),
  );
  for (const src of photos) {
    const out = `src${thumbPath(src)}`;
    if (fs.existsSync(out)) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    try {
      execFileSync("cwebp", ["-quiet", "-q", String(QUALITY), "-resize", String(WIDTH), "0", `src${src}`, "-o", out]);
    } catch (error) {
      throw new Error(`Couldn't make the gallery thumbnail ${out} (it needs cwebp: brew install webp). ${error.message}`);
    }
    console.log(`[gallery] Made ${out}: commit it.`);
  }
}
