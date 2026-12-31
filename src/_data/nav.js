// The main menu, per language, in the Wix site's order (www.adhdotech.org, 2026-11-06).
// Paths keep the Wix paths. The English labels were relabelled in
// https://github.com/ADHDoTECH/ADT-website/issues/7 (Mentor Kit, Recent Lectures, In the Press).
// "More info" (/onpager) became "דפי מידע" / "Brochures" on 2026-12-07.
// The Mentor Kit (/about-1) is in the Members Area, behind the Shared Password:
// https://github.com/ADHDoTECH/ADT-website/issues/9
// "קידום העמותה" / "Promote ADHDoTECH" (/board) was the password-protected Board Page until 2026-12-31.

export default {
  he: [
    { label: "אודות", href: "/about" },
    { label: "שירותים לארגונים", href: "/org-solutions" },
    {
      label: "תוכנית המנטורינג",
      href: "/mentoring-program",
      children: [{ label: "ערכת מנטורים", href: "/about-1" }],
    },
    {
      label: "אירועים",
      href: "/blank-1",
      children: [{ label: "הרצאות אחרונות", href: "/events-recording" }],
    },
    { label: "כתבו עלינו בעיתונות", href: "/s-projects-side-by-side" },
    { label: "דפי מידע", href: "/onpager" },
    { label: "Blog", href: "/blog" },
    { label: "קידום העמותה", href: "/board" },
  ],

  en: [
    { label: "About", href: "/en/about" },
    { label: "Services for organizations", href: "/en/org-solutions" },
    {
      label: "Mentoring Program",
      href: "/en/mentoring-program",
      children: [{ label: "Mentor Kit", href: "/en/about-1" }],
    },
    {
      label: "Events",
      href: "/en/blank-1",
      children: [{ label: "Recent Lectures", href: "/en/events-recording" }],
    },
    { label: "In the Press", href: "/en/s-projects-side-by-side" },
    { label: "Brochures", href: "/en/onpager" },
    { label: "Blog", href: "/en/blog" },
    { label: "Promote ADHDoTECH", href: "/en/board" },
  ],
};
