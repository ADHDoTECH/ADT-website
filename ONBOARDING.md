# ADHDoTECH website: handover

For a new person, with Claude Code, taking over or sharing the work on www.adhdotech.org. Read this once, then [CLAUDE.md](CLAUDE.md) (how the site is built and deployed) and [GLOSSARY.md](GLOSSARY.md) (the words we use).

## What this is

ADHDoTECH's public website is moving from Wix to a static [Eleventy](https://www.11ty.dev/) site in Hebrew and English, on Firebase Hosting (project `adt-website-28182`). Claude Code maintains and deploys it from a local copy of this repo.

- Code: https://github.com/ADHDoTECH/ADT-website (public)
- Test address (live now): https://adt-website-28182.web.app
- The plan and every decision: the map, [issue 1](https://github.com/ADHDoTECH/ADT-website/issues/1). Each closed ticket holds its decision in its resolution comment.

## Where it stands (23 November 2026)

Done and live on web.app: every page, the blog and the Past Events in both languages, and the Members Area (the Mentor Kit, behind the Shared Password).

Left, on the map's critical path. Both need access to the domain's DNS:

1. [Move adhdotech.org DNS to Squarespace](https://github.com/ADHDoTECH/ADT-website/issues/3): the domain is registered at Squarespace, but its DNS is still on Wix's nameservers. The Google email records (MX, SPF) must be copied exactly, so info@adhdotech.org keeps working.
2. [Switch adhdotech.org to the Firebase site](https://github.com/ADHDoTECH/ADT-website/issues/10): waits for step 1.

Later, outside the map: [SUMIT donation page](https://github.com/ADHDoTECH/ADT-website/issues/12), [English onpager PDFs](https://github.com/ADHDoTECH/ADT-website/issues/13).

## Access you need (David grants these)

| What | Why | How David grants it |
|---|---|---|
| GitHub: write access to `ADHDoTECH/ADT-website` | push to `main`, edit and close issues | GitHub → ADHDoTECH org → People → Invite member, or repo → Settings → Collaborators → Write |
| Firebase project `adt-website-28182` | deploy | Firebase console → Project settings → Users and permissions → Add member, role *Firebase Hosting Admin* (or *Editor*) |
| The **Shared Password** | every build needs it (see below) | David sends it privately (e.g. a password manager share), never by email, chat, an issue or a commit |
| Squarespace Domains (adhdotech.org) | the DNS tickets 3 and 10 | Squarespace → Domains → adhdotech.org → Permissions, add a contributor |
| Wix site (optional) | read the old site until it's gone | Wix dashboard → Settings → Roles & Permissions |
| Google Drive, ADT - Main shared drive (optional) | backup of the Wix media: `Marketing/Marketing New/Website/wix-media-backup` | add as a member of the shared drive |

## Set up on your computer

You need Node.js 20 or later, git, the GitHub CLI (`gh`) and the Firebase CLI (`npm install -g firebase-tools`).

```bash
git clone https://github.com/ADHDoTECH/ADT-website.git
cd ADT-website
npm install
gh auth login
firebase login
```

Then save the Shared Password, which David gave you, in the git-ignored file `.shared-password`. This asks for it without showing it:

```bash
read -rs "pw?Shared Password: " && print -r -- "$pw" > .shared-password && chmod 600 .shared-password && unset pw
```

(That is zsh, the macOS default. In bash: `read -rsp "Shared Password: " pw && printf '%s\n' "$pw" > .shared-password && chmod 600 .shared-password && unset pw`.)

Check it all works:

```bash
npm run preview
```

It should print `[members-area] Encrypted 2 page(s) with StatiCrypt.` and serve the site on http://localhost:5050. Open `/about-1` and type the password to see the Mentor Kit.

## Rules that are easy to break

- **Always pass `--project adt-website-28182`** to `firebase` commands. The npm scripts do: use `npm run deploy`, not `firebase deploy`.
- **The repo is public.** Never commit the Shared Password or the Members Area text in plain text. The Mentor Kit's source is only in `members-area/*.md.enc`; edit it with `npm run members:open` → edit → `npm run members:seal` (see CLAUDE.md, "Members Area").
- **Changing the Shared Password** (`npm run members:password`) re-encrypts the sources. Tell everyone who builds the site, or their builds fail.
- **No automatic deploy:** deploy from your computer (`npm run deploy`), then commit and push to `main`. Pull first, since someone else may have deployed.
- Videos go on YouTube (@ADHDoTECH), not in git. Nothing may point at `wixstatic.com`.

## Working with Claude Code

- Open Claude Code in the repo folder. It reads CLAUDE.md by itself.
- The map is worked with the *wayfinder* skill, from Matt Pocock's skills plugin (`mattpocock-skills`, in the Claude plugins catalog). Install it, then ask Claude to "work the wayfinder map, issue 1". It claims the next open ticket by assigning it to you, so two people don't take the same one.
- Issues are handled with `gh` (`gh issue view 3 --comments`).
- Hand-over notes from earlier sessions are in the closed tickets' resolution comments.

## Who

David Tsur set this up and holds the Shared Password and the admin rights.
