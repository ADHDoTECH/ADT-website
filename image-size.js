// The width and height of an image under src/ (SVG, PNG, JPEG, WebP or GIF), read from the
// file itself, for an <img>'s width and height: the browser then keeps the image's space
// before it loads, so the page doesn't jump. Returns null if it can't tell.

import fs from "node:fs";

export function imageSize(src) {
  let data;
  try {
    data = fs.readFileSync(`src${src}`);
  } catch {
    return null;
  }
  const size = read(data, src.toLowerCase());
  return size && size.width > 0 && size.height > 0
    ? { width: Math.round(size.width), height: Math.round(size.height) }
    : null;
}

function read(b, name) {
  if (name.endsWith(".svg")) {
    const tag = (b.toString("utf8").match(/<svg\b[^>]*>/) || [""])[0];
    const attr = (n) => parseFloat((tag.match(new RegExp(`\\s${n}="([\\d.]+)(px)?"`)) || [])[1]);
    const box = (tag.match(/viewBox="([^"]+)"/) || [])[1]?.trim().split(/[\s,]+/).map(Number);
    return { width: attr("width") || box?.[2], height: attr("height") || box?.[3] };
  }
  if (b.toString("ascii", 1, 4) === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b.toString("ascii", 0, 3) === "GIF") return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    return null;
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    // JPEG: the first start-of-frame marker holds the size.
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}
