// Structured data (schema.org JSON-LD) for Answer Engines and search engines. Visitors don't see it.
// Every page says who ADHDoTECH is (the organisation, from site.js) and what the page is. Then,
// depending on the page:
//   - a blog post (src/post/, src/en/post/) is a BlogPosting: title, author, dates, image;
//   - a page with `faq` in its front matter is an FAQPage, read from the page itself: each ###
//     question with the text under it. `faq: true` takes every ### on the page; a list of ##
//     headings, e.g. `faq: ["שאלות נפוצות"]`, takes only the ### under those headings;
//   - a page with `listsPastEvents: true` lists every Past Event (src/_data/pastEvents.json).
// The layout (base.njk) calls it through the `structuredData` filter. See CLAUDE.md, GEO.

import { readFileSync } from "node:fs";
import site from "./src/_data/site.js";

// Each blog author's one-line bio per language, and a profile link (also shown under the post).
const authors = JSON.parse(readFileSync(new URL("./src/_data/authors.json", import.meta.url), "utf8"));

const org = site.organization;
const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const abs = (path) => site.url + encodeURI(path);

// The organisation, in the page's language. No street address: only the country.
function organization(lang) {
  return {
    "@type": "NGO",
    "@id": orgId,
    name: site.name,
    alternateName: org.alternateNames,
    legalName: org.legalName,
    identifier: {
      "@type": "PropertyValue",
      propertyID: lang === "he" ? "מספר עמותה (ע״ר)" : "Israeli nonprofit registration number (ע״ר)",
      value: org.registrationNumber,
    },
    url: `${site.url}${lang === "he" ? "/" : "/en/"}`,
    logo: { "@type": "ImageObject", url: abs(org.logo) },
    image: abs(site.shareImage),
    email: site.email,
    description: org.description[lang],
    slogan: site.tagline,
    foundingDate: org.foundingDate,
    founder: { "@type": "Person", name: org.founder[lang], sameAs: org.founder.sameAs },
    areaServed: { "@type": "Country", name: org.country[lang] },
    address: { "@type": "PostalAddress", addressCountry: "IL" },
    knowsAbout: org.knowsAbout[lang],
    sameAs: [...site.social.map((s) => s.href), ...org.sameAs],
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: site.name,
    inLanguage: ["he", "en"],
    publisher: { "@id": orgId },
  };
}

// HTML to plain text: paragraphs and list items on their own lines.
function toText(html) {
  return html
    .replace(/<(br|\/p|\/li|\/h\d)\b[^>]*>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "- ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

// The page's questions and answers: each <h3> with the HTML up to the next <h2> or <h3>.
function faqQuestions(html, faq) {
  const sections = faq === true ? null : [].concat(faq);
  const headings = [...html.matchAll(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const questions = [];
  let section = null;
  headings.forEach((h, i) => {
    const text = toText(h[2]);
    if (h[1] === "2") {
      section = text;
      return;
    }
    if (sections && !sections.includes(section)) return;
    const start = h.index + h[0].length;
    const end = i + 1 < headings.length ? headings[i + 1].index : html.length;
    const answer = toText(html.slice(start, end));
    if (answer) {
      questions.push({
        "@type": "Question",
        name: text,
        acceptedAnswer: { "@type": "Answer", text: answer },
      });
    }
  });
  if (sections && !questions.length) {
    throw new Error(`structured data: no questions found under ${sections.join(", ")}`);
  }
  return questions;
}

// The UTC offset of Israel time on a date, e.g. "+03:00" in summer.
function israelOffset(date, time) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jerusalem",
    timeZoneName: "longOffset",
  }).formatToParts(new Date(`${date}T${time}:00Z`));
  return parts.find((p) => p.type === "timeZoneName").value.replace("GMT", "") || "+00:00";
}

// A Past Event. Its @id is its place in the language's events page (/blank-1#<Wix slug>).
function pastEvent(e, lang) {
  const [, start, end] = (e.time || "").match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/) || [];
  const at = (time) => {
    if (!time) return e.date;
    const hhmm = time.padStart(5, "0");
    return `${e.date}T${hhmm}:00${israelOffset(e.date, hhmm)}`;
  };
  const place = e.location ? e.location[lang] : null;
  const online = place === "Zoom";
  const id = abs(`${lang === "he" ? "" : "/en"}/blank-1`) + `#${e.wixSlug}`;
  return {
    "@type": "EducationEvent",
    "@id": id,
    url: id,
    name: e.title[lang],
    description: e.description[lang],
    startDate: at(start),
    ...(end && { endDate: at(end) }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: `https://schema.org/${online ? "Online" : "Offline"}EventAttendanceMode`,
    ...(place && {
      location: online
        ? { "@type": "VirtualLocation", name: "Zoom" }
        : { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressCountry: "IL" } },
    }),
    ...(e.image && { image: abs(e.image) }),
    ...(e.recording && { recordedIn: { "@type": "CreativeWork", url: e.recording } }),
    ...(e.speakers && {
      performer: e.speakers.map((s) => ({ "@type": "Person", name: s[lang] })),
    }),
    // Entry was free. The event is over, so registration is closed: Google's nearest value is SoldOut.
    ...(e.free && {
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "ILS",
        availability: "https://schema.org/SoldOut",
        url: id,
      },
    }),
    organizer: { "@id": orgId },
  };
}

const isoDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : undefined);

function blogPosting(d, pageUrl) {
  return {
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: { "@id": pageUrl },
    url: pageUrl,
    headline: d.title,
    ...((d.description || d.excerpt) && { description: d.description || d.excerpt }),
    ...(d.image && { image: abs(d.image) }),
    datePublished: isoDate(d.date),
    dateModified: isoDate(d.updated || d.date),
    inLanguage: d.lang,
    author: d.author
      ? {
          "@type": "Person",
          name: d.author,
          ...(authors[d.author]?.[d.lang] && { description: authors[d.author][d.lang] }),
          ...(authors[d.author]?.sameAs && { sameAs: authors[d.author].sameAs }),
        }
      : { "@type": "Person", name: site.name },
    publisher: { "@id": orgId },
    isPartOf: { "@id": abs(d.lang === "he" ? "/blog" : "/en/blog") },
  };
}

// The page as a whole: what kind of page it is, plus anything listed on it.
function webPage(d, pageUrl) {
  const path = d.url.replace(/^\/en(\/|$)/, "/");
  const type = d.faq ? "FAQPage" : path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage";
  return {
    "@type": type,
    "@id": pageUrl,
    url: pageUrl,
    name: d.fullTitle,
    ...(d.description && { description: d.description }),
    inLanguage: d.lang,
    isPartOf: { "@id": websiteId },
    ...(path === "/" || path === "/about" ? { about: { "@id": orgId } } : {}),
    ...(d.faq && { mainEntity: faqQuestions(d.content, d.faq) }),
    // The facts page: its numbered sources, and when it was last updated.
    ...(d.sources && {
      citation: d.sources.map((s) => ({ "@type": "CreativeWork", name: s.text, url: s.url })),
    }),
    ...(d.sources && d.updated && { dateModified: isoDate(d.updated) }),
  };
}

// The <script> for one page. `d` holds the page's url, lang, title, fullTitle, description and
// content, and from its front matter: faq, listsPastEvents, and for posts excerpt, image, date,
// updated and author. The Members Area and the 404 page get none.
export function structuredData(d, pastEvents = []) {
  if (d.membersArea || !d.url || d.url === "/404") return "";
  const pageUrl = abs(d.url);
  const isPost = /^\/(en\/)?post\//.test(d.url);
  const graph = [organization(d.lang), website(), webPage(d, pageUrl)];
  if (isPost) graph.push(blogPosting(d, pageUrl));
  if (d.listsPastEvents) graph.push(...pastEvents.map((e) => pastEvent(e, d.lang)));
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1);
  // "<" escaped, so nothing in the data can close the <script> early.
  return `<script type="application/ld+json">\n${json.replace(/</g, "\\u003c")}\n</script>`;
}
