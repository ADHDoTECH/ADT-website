// The Members Area: pages only ADHDoTECH members may read, opened with the Shared Password
// (see GLOSSARY.md and https://github.com/ADHDoTECH/ADT-website/issues/9).
//
// The repo is public, so the pages' source is kept encrypted too:
//   members-area/<path>.md.enc   the page source, encrypted with the Shared Password (committed)
//   members-area/<path>.md       a plain-text working copy, only while editing (git-ignored)
// <path> is the page's path under src/ (about-1.md -> /about-1, en/about-1.md -> /en/about-1).
//
// The Board Page (board.md -> /board, en/board.md -> /en/board) works the same way, but opens
// with its own Board Password, so members who know the Shared Password can't open it.
// The Board Password is read from BOARD_PASSWORD or the git-ignored file .board-password.
//
// The build (eleventy.config.js) decrypts the sources in memory, builds them like any other page,
// then encrypts each built page with StatiCrypt and puts a password form in its place.
//
// The Shared Password is never committed. It is read from the environment variable
// SHARED_PASSWORD or, if that is not set, from the git-ignored file .shared-password.
// The StatiCrypt salt in .staticrypt.json is not secret and is committed, so a member's
// "remember me" keeps working across deploys.
//
// Commands (npm run members:<command>):
//   open      decrypt every source into its plain-text working copy, to edit it
//   seal      encrypt the working copies back into the sources and delete the working copies
//   password  set or change the Shared Password (asks for it, re-encrypts the sources);
//             with `-- --board`, the Board Password

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const cryptoEngine = require("staticrypt/lib/cryptoEngine.js");
const codec = require("staticrypt/lib/codec.js").init(cryptoEngine);
const { buildStaticryptJS } = require("staticrypt/cli/helpers.js");

const ROOT = path.dirname(fileURLToPath(import.meta.url));
export const SOURCE_DIR = path.join(ROOT, "members-area");
const SALT_FILE = path.join(ROOT, ".staticrypt.json");
const ENC = ".enc";

// The two locked areas, each with its own password. `store` starts the names under which a
// browser remembers the password, so remembering one area doesn't sign the visitor out of the other.
const AREAS = {
  members: { name: "Shared Password", env: "SHARED_PASSWORD", file: ".shared-password", store: "staticrypt" },
  board: { name: "Board Password", env: "BOARD_PASSWORD", file: ".board-password", store: "adt_board" },
};
/** The area a page belongs to: "board" for board.md and en/board.md, else "members". */
export const areaOf = (rel) => (path.basename(rel) === "board.md" ? "board" : "members");

// Markers the layout puts around a Members Area page's content (base.njk); the lock page
// replaces what is between them with the password form.
export const CONTENT_START = "<!-- members-area:content -->";
export const CONTENT_END = "<!-- /members-area:content -->";

/** An area's password, or null when none is set on this machine. */
export function readPassword(area = "members") {
  const { env, file } = AREAS[area];
  if (process.env[env]) return process.env[env];
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return null;
  const password = fs.readFileSync(full, "utf8").replace(/\r?\n$/, "");
  return password || null;
}

/** The StatiCrypt salt, created once and kept in .staticrypt.json. */
function readSalt({ create = false } = {}) {
  if (fs.existsSync(SALT_FILE)) {
    const { salt } = JSON.parse(fs.readFileSync(SALT_FILE, "utf8"));
    if (!/^[0-9a-f]{32}$/.test(salt || "")) throw new Error(`${SALT_FILE}: "salt" is not 32 hex characters`);
    return salt;
  }
  if (!create) throw new Error(`${SALT_FILE} is missing`);
  const salt = cryptoEngine.generateRandomSalt();
  fs.writeFileSync(SALT_FILE, JSON.stringify({ salt }, null, 4) + "\n");
  return salt;
}

/** The key everything is encrypted with: the Shared Password hashed with the salt (slow on purpose). */
export async function hashPassword(password, salt = readSalt({ create: true })) {
  return { salt, hashedPassword: await cryptoEngine.hashPassword(password, salt) };
}

async function decrypt(cipherText, key) {
  const result = await codec.decode(cipherText.trim(), key.hashedPassword, key.salt);
  return result.success ? result.decoded : null;
}

/** Every file under members-area/ with the given ending, as paths relative to it. */
function listFiles(ending, dir = SOURCE_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(ending, full);
    return entry.name.endsWith(ending) ? [path.relative(SOURCE_DIR, full)] : [];
  });
}

const inArea = (area) => (rel) => !area || areaOf(rel) === area;
const sourcePaths = (area) => listFiles(".md" + ENC).map((p) => p.slice(0, -ENC.length)).filter(inArea(area));
const workingCopies = (area) => listFiles(".md").filter(inArea(area));

/**
 * One area's pages for the build: [{ path: "about-1.md", content }].
 * Throws when a working copy differs from its source, so nothing unsealed is ever deployed.
 */
export async function readPages(password, area = "members") {
  const key = await hashPassword(password);
  const pages = [];
  for (const rel of sourcePaths(area)) {
    const content = await decrypt(fs.readFileSync(path.join(SOURCE_DIR, rel + ENC), "utf8"), key);
    if (content === null) {
      throw new Error(`members-area/${rel}${ENC} does not open with this ${AREAS[area].name}.`);
    }
    pages.push({ path: rel, content });
  }
  for (const rel of workingCopies(area)) {
    const page = pages.find((p) => p.path === rel);
    const working = fs.readFileSync(path.join(SOURCE_DIR, rel), "utf8");
    if (!page || page.content !== working) {
      throw new Error(
        `members-area/${rel} has changes that are not sealed. ` +
          "Run `npm run members:seal` to keep them (or delete the file to drop them).",
      );
    }
  }
  return pages;
}

/** Writes the source of one page, encrypted. */
async function writeSource(rel, content, key) {
  const cipherText = await codec.encodeWithHashedPassword(content, key.hashedPassword);
  fs.mkdirSync(path.dirname(path.join(SOURCE_DIR, rel)), { recursive: true });
  fs.writeFileSync(path.join(SOURCE_DIR, rel + ENC), cipherText + "\n");
}

/**
 * The locked page: the built page with its content replaced by the password form,
 * and the whole built page inside it, encrypted.
 */
export async function lockPage(html, key, words, area = "members") {
  const { store } = AREAS[area];
  const start = html.indexOf(CONTENT_START);
  const end = html.indexOf(CONTENT_END);
  if (start === -1 || end === -1) throw new Error("Members Area page has no content markers (base.njk)");

  const encrypted = await codec.encodeWithHashedPassword(html, key.hashedPassword);
  const config = {
    staticryptEncryptedMsgUniqueVariableName: encrypted,
    isRememberEnabled: true,
    rememberDurationInDays: 0, // remembered until the Shared Password changes
    staticryptSaltUniqueVariableName: key.salt,
  };

  const form = lockForm(words);
  const script = `<script>
(async function () {
  const staticrypt = (${buildStaticryptJS()}).init(${JSON.stringify(config)}, {
    rememberExpirationKey: "${store}_expiration",
    rememberPassphraseKey: "${store}_passphrase",
    replaceHtmlCallback: null,
    clearLocalStorageCallback: null,
  });
  const lock = document.getElementById("members-lock");
  const form = document.getElementById("members-lock-form");
  const input = document.getElementById("members-lock-password");
  const error = document.getElementById("members-lock-error");
  document.getElementById("members-lock-show").addEventListener("change", function () {
    input.type = this.checked ? "text" : "password";
  });
  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    error.hidden = true;
    const { isSuccessful } = await staticrypt.handleDecryptionOfPage(
      input.value,
      document.getElementById("members-lock-remember").checked,
    );
    if (!isSuccessful) {
      error.hidden = false;
      input.select();
    }
  });
  // Opens at once when the password is remembered on this device or comes in a link.
  // Only after the page has loaded: StatiCrypt replaces the page with document.write,
  // which adds to the page instead of replacing it while the page is still loading.
  async function openIfRemembered() {
    const { isSuccessful } = await staticrypt.handleDecryptOnLoad();
    if (!isSuccessful) {
      lock.hidden = false;
      input.focus();
    }
  }
  if (document.readyState === "complete") openIfRemembered();
  else window.addEventListener("load", openIfRemembered);
})();
</script>`;

  const locked = html.slice(0, start) + form + html.slice(end + CONTENT_END.length);
  // A function as replacement, so "$" in the script is not read as a pattern.
  return locked.replace("</body>", () => `${script}\n</body>`);
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The password form. `words` are the page's title and the layout's words (site.js, membersArea). */
function lockForm(w) {
  return `<section class="members-lock" id="members-lock" hidden>
<h1>${escapeHtml(w.title)}</h1>
<p>${escapeHtml(w.instructions)}</p>
<form id="members-lock-form" class="members-lock-form">
<label for="members-lock-password">${escapeHtml(w.passwordLabel)}</label>
<input id="members-lock-password" type="password" name="password" autocomplete="current-password" required>
<label class="members-lock-check"><input id="members-lock-show" type="checkbox"> ${escapeHtml(w.showPassword)}</label>
<label class="members-lock-check"><input id="members-lock-remember" type="checkbox" checked> ${escapeHtml(w.remember)}</label>
<p id="members-lock-error" class="members-lock-error" role="alert" hidden>${escapeHtml(w.wrongPassword)}</p>
<button type="submit" class="button">${escapeHtml(w.open)}</button>
</form>
<p class="members-lock-help">${escapeHtml(w.help)} <a href="${escapeHtml(w.helpHref)}">${escapeHtml(w.helpLink)}</a></p>
</section>
<noscript><p>${escapeHtml(w.noscript)}</p></noscript>`;
}

// ---------------------------------------------------------------------------------------------
// Commands

async function askHidden(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  let muted = false;
  rl._writeToOutput = (s) => {
    if (!muted || s.includes("\n")) rl.output.write(muted ? "\n" : s);
  };
  const answer = await new Promise((resolve) => {
    rl.question(question, resolve);
    muted = true;
  });
  rl.close();
  return answer;
}

const passwordCommand = (area) => `npm run members:password${area === "board" ? " -- --board" : ""}`;

/** The key of each area, worked out once per command and only for the areas it touches. */
function areaKeys() {
  const keys = {};
  return async (rel) => {
    const area = areaOf(rel);
    if (!keys[area]) {
      const password = readPassword(area);
      if (!password) {
        throw new Error(`No ${AREAS[area].name} on this machine. Run \`${passwordCommand(area)}\` first.`);
      }
      keys[area] = await hashPassword(password);
    }
    return keys[area];
  };
}

async function open({ force }) {
  const keyOf = areaKeys();
  for (const rel of sourcePaths()) {
    const key = await keyOf(rel);
    const content = await decrypt(fs.readFileSync(path.join(SOURCE_DIR, rel + ENC), "utf8"), key);
    if (content === null) {
      throw new Error(`members-area/${rel}${ENC} does not open with this ${AREAS[areaOf(rel)].name}.`);
    }
    const working = path.join(SOURCE_DIR, rel);
    if (fs.existsSync(working) && fs.readFileSync(working, "utf8") !== content && !force) {
      throw new Error(`members-area/${rel} has unsealed changes. Seal them, or add --force to overwrite them.`);
    }
    fs.writeFileSync(working, content);
    console.log(`opened members-area/${rel}`);
  }
}

async function seal() {
  const keyOf = areaKeys();
  for (const rel of workingCopies()) {
    const key = await keyOf(rel);
    const working = path.join(SOURCE_DIR, rel);
    const content = fs.readFileSync(working, "utf8");
    const encPath = path.join(SOURCE_DIR, rel + ENC);
    const current = fs.existsSync(encPath) ? await decrypt(fs.readFileSync(encPath, "utf8"), key) : null;
    if (current !== content) {
      await writeSource(rel, content, key);
      console.log(`sealed members-area/${rel}${ENC}`);
    }
    fs.unlinkSync(working);
  }
}

async function changePassword(area) {
  const { name, env, file } = AREAS[area];
  const rels = sourcePaths(area);
  // Before an area's first password there is nothing to seal its working copies with.
  if (workingCopies(area).length && (rels.length || readPassword(area))) {
    throw new Error("Seal the working copies first: npm run members:seal");
  }
  let pages = [];
  if (rels.length) {
    const current = readPassword(area) || (await askHidden(`Current ${name}: `));
    const key = await hashPassword(current);
    for (const rel of rels) {
      const content = await decrypt(fs.readFileSync(path.join(SOURCE_DIR, rel + ENC), "utf8"), key);
      if (content === null) throw new Error(`That is not the current ${name}.`);
      pages.push({ rel, content });
    }
  }
  const password = await askHidden(`New ${name}: `);
  if (!password) throw new Error("No password given; nothing changed.");
  if ((await askHidden("Type it again: ")) !== password) throw new Error("The two don't match; nothing changed.");
  if (password.length < 12) console.log("Note: a longer password (12+ characters, e.g. a few words) is much harder to guess.");

  if (area === "board" && password === readPassword("members")) {
    throw new Error("The Board Password must differ from the Shared Password; nothing changed.");
  }

  const key = await hashPassword(password);
  for (const { rel, content } of pages) await writeSource(rel, content, key);
  if (!process.env[env]) fs.writeFileSync(path.join(ROOT, file), password + "\n", { mode: 0o600 });
  console.log(
    `Saved${process.env[env] ? ` (update ${env} too)` : ` in ${file}`}; ` +
      `${pages.length} page source(s) re-encrypted. Build and deploy to put it live.`,
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [command, ...args] = process.argv.slice(2);
  const commands = {
    open: () => open({ force: args.includes("--force") }),
    seal,
    password: () => changePassword(args.includes("--board") ? "board" : "members"),
  };
  if (!commands[command]) {
    console.error("Usage: node members-area.js open [--force] | seal | password [--board]");
    process.exit(1);
  }
  commands[command]().catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  });
}
