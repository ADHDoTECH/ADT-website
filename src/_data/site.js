// Site-wide settings and the interface words of the shared layout, per language.
// Page text does not belong here: it lives in each page's own file.

const email = "info@adhdotech.org";
const mailto = (subject) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

// Links that open forms or files outside the site (Stage 1 has no forms of its own).
const forms = {
  newsletter: "https://forms.monday.com/forms/890a3ccf011cced519ee6f486fbfbcb2?r=euc1",
  guestLecturer: "https://forms.monday.com/forms/c2c90977f69e1c10e606e62f8f2b3b74?r=euc1",
  volunteer: "https://forms.monday.com/forms/1a10cc7fd472f55a15c388a668682bb4?r=euc1",
};
// The legal documents (Hebrew only), hosted on the site. Originals: ADT - Main shared drive, Legal/תקנון אתר +הנגשה/.
const accessibilityStatement = "/media/pdf/accessibility-statement-he.pdf";
const termsOfUse = "/media/pdf/terms-of-use-he.pdf";

export default {
  name: "ADHDoTECH",
  url: "https://www.adhdotech.org",
  email,
  tagline: "Unlocking ADHD Talents in High-Tech",
  // The image shown when a page is shared on social media, unless the page sets `image`.
  shareImage: "/media/logo/copy-of-round-logo.png",
  // Google Analytics 4: the www.adhdotech.org data stream in the ADT Analytics account, the same one
  // the Wix site used. The tag loads only after a visitor accepts the cookie banner, and only on the
  // live domain, so previews and web.app aren't counted.
  analyticsId: "G-BYRSLC98WH",
  analyticsHosts: ["www.adhdotech.org", "adhdotech.org"],

  social: [
    { name: "Instagram", href: "https://www.instagram.com/adhdotech/" },
    { name: "Facebook", href: "https://www.facebook.com/groups/604119371278871" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/adhdotech/" },
    { name: "YouTube", href: "https://www.youtube.com/@ADHDoTECH" },
    { name: "Eventbrite", href: "https://www.eventbrite.ie/o/adhdotech-81965760923" },
  ],

  // Who ADHDoTECH is, for Answer Engines and search engines: the structured data on every page
  // (structured-data.js) and /llms.txt. Facts from the public registers (GuideStar Israel, the
  // Registrar of Nonprofits). Never add the street address. See CLAUDE.md, GEO.
  organization: {
    legalName: "קשב-טק (ע״ר)",
    alternateNames: ["קשב-טק", "ADHDOTECH (R.A.)", "ADHDoTech"],
    registrationNumber: "580815967", // ע״ר, registered 22 April 2025
    foundingDate: "2022", // the start of activity
    logo: "/media/logo/copy-of-round-logo.png",
    founder: { he: "דודי צור", en: "David Tsur", sameAs: "https://www.linkedin.com/in/davidtsur/" },
    // Profiles beyond the social links in the footer: GuideStar and Wikidata (issue 21).
    sameAs: [
      "https://www.guidestar.org.il/organization/580815967",
      "https://www.wikidata.org/wiki/Q142407818",
    ],
    description: {
      he: "ADHDoTECH (קשב-טק, ע״ר 580815967) היא עמותה ישראלית שפועלת מאז 2022 למען אנשים עם הפרעת קשב וריכוז (ADHD) בהייטק: תוכנית מנטורינג שבה אנשי הייטק עם ADHD מלווים מנטיז, קהילה ומפגשים, והרצאות, הכשרות למנהלים ושירותים לארגונים. היא פועלת בכל הארץ, בזום ופנים אל פנים.",
      en: "ADHDoTECH (Hebrew: קשב-טק, Israeli nonprofit no. 580815967) is an Israeli nonprofit, active since 2022, for people with ADHD in high-tech: a mentoring program in which tech professionals with ADHD mentor mentees, a community with meetups, and lectures, manager training and services for organizations. It works across Israel, on Zoom and in person.",
    },
    knowsAbout: {
      he: ["הפרעת קשב וריכוז (ADHD)", "ADHD בעבודה", "נוירודייברסיטי", "מנטורינג", "הייטק"],
      en: ["ADHD", "ADHD in the workplace", "Neurodiversity", "Mentoring", "High-tech"],
    },
    country: { he: "ישראל", en: "Israel" },
  },

  // IndexNow (indexnow.js): after each deploy, tell Bing and the other IndexNow engines which
  // pages changed. The key isn't secret: the site serves it at /<key>.txt to prove it's ours.
  indexNowKey: "a18e26e119e59254cb5b6e8b1e24d543",

  he: {
    dir: "rtl",
    locale: "he_IL",
    home: "/",
    languageName: "עברית",
    skipToContent: "דלג לתוכן",
    menuLabel: "תפריט ראשי",
    homeLabel: "דף הבית",
    // The cookie banner: Google Analytics and Google Ads load only after "accept".
    cookies: {
      label: "הסכמה לעוגיות",
      text: "אנחנו משתמשים בעוגיות של Google Analytics ו-Google Ads כדי להבין איך משתמשים באתר ולמדוד את הפרסום שלנו. הן נשמרות רק אם תאשרו. האתר עצמו לא שומר פרטים אישיים כמו שם או כתובת אימייל.",
      accept: "אישור",
      decline: "לא, תודה",
      settings: "הגדרות עוגיות",
    },
    // Contact and Donate are email links (no forms or payments in Stage 1).
    contact: "צרו קשר",
    contactHref: mailto("צור קשר - אתר ADHDoTECH"),
    donate: "תרמו לעמותה",
    donateHref: mailto("תרומה לעמותה"),
    followUs: "עקבו אחרינו",
    community: {
      heading: "הצטרפו לקהילה",
      links: [
        { label: "הירשמו לניוזלטר שלנו", href: forms.newsletter },
        { label: "רישום לשיתוף פעולה/מרצה אורח בקהילה", href: forms.guestLecturer },
      ],
    },
    more: {
      heading: "מידע נוסף",
      links: [
        { label: "שאלות ותשובות", href: "/q-a" },
        { label: "עובדות ונתונים על ADHD בעבודה", href: "/adhd-facts" },
        { label: "התנדבו ב-ADHDoTECH", href: forms.volunteer },
        { label: "הרצאות אחרונות", href: "/events-recording" },
        { label: "שירותים לארגונים", href: "/org-solutions" },
        { label: "תוכנית המנטורינג", href: "/mentoring-program" },
        { label: "גלריה", href: "/gallery" },
        { label: "צרו קשר", href: "/contact" },
      ],
    },
    legal: [
      { label: "הצהרת נגישות", href: accessibilityStatement },
      { label: "תנאי שימוש ותקנון", href: termsOfUse },
    ],
    rights: "כל הזכויות שמורות.",
    // One line in every page's footer that says what ADHDoTECH is (GEO, issue 18).
    footerAbout: "ADHDoTECH (קשב-טק, ע״ר 580815967) היא עמותה ישראלית שעוזרת לאנשים עם הפרעת קשב וריכוז (ADHD) להצליח בהייטק, באמצעות מנטורינג, קהילה ושירותים לארגונים.",
    // Words used by the blog and the Past Events list.
    blog: "בלוג",
    backToBlog: "לכל הפוסטים",
    readMore: "להמשך קריאה",
    minutesToRead: "דקות קריאה",
    recording: "צפייה בהקלטה",
    // The password form of the Members Area pages (members-area.js).
    membersArea: {
      instructions: "הדף הזה מיועד לחברי ADHDoTECH. הקלידו את הסיסמה המשותפת כדי לפתוח אותו.",
      passwordLabel: "סיסמה",
      showPassword: "הצגת הסיסמה",
      remember: "לזכור אותי במכשיר הזה",
      wrongPassword: "הסיסמה לא נכונה. נסו שוב.",
      open: "כניסה",
      help: "אין לכם את הסיסמה?",
      helpLink: "כתבו לנו",
      helpHref: mailto("סיסמה לאזור החברים - אתר ADHDoTECH"),
      noscript: "כדי לפתוח את הדף הזה צריך להפעיל JavaScript בדפדפן.",
    },
    // What the Board Page's password form says differently.
    boardPage: {
      instructions: "הדף הזה מיועד לחברי הדירקטוריון של ADHDoTECH. הקלידו את סיסמת הדירקטוריון כדי לפתוח אותו.",
      helpHref: mailto("סיסמה לדף הדירקטוריון - אתר ADHDoTECH"),
    },
  },

  en: {
    dir: "ltr",
    locale: "en_US",
    home: "/en/",
    languageName: "English",
    skipToContent: "Skip to content",
    menuLabel: "Main menu",
    homeLabel: "Home",
    cookies: {
      label: "Cookie consent",
      text: "We use Google Analytics and Google Ads cookies to see how the site is used and to measure our ads. They're set only if you accept. The site itself doesn't save personal details such as your name or email address.",
      accept: "Accept",
      decline: "No thanks",
      settings: "Cookie settings",
    },
    contact: "Contact us",
    contactHref: mailto("Contact - ADHDoTECH website"),
    donate: "Donate",
    donateHref: mailto("Donation"),
    followUs: "Follow us",
    community: {
      heading: "Join our community",
      links: [
        { label: "Join our newsletter", href: forms.newsletter },
        { label: "Collaborate or guest-lecture in our community", href: forms.guestLecturer },
      ],
    },
    more: {
      heading: "Quick navigation",
      links: [
        { label: "Questions and answers", href: "/en/q-a" },
        { label: "ADHD at work: facts and figures", href: "/en/adhd-facts" },
        { label: "Volunteer at ADHDoTECH", href: forms.volunteer },
        { label: "Recent lectures", href: "/en/events-recording" },
        { label: "Services for organizations", href: "/en/org-solutions" },
        { label: "Mentoring program", href: "/en/mentoring-program" },
        { label: "Gallery", href: "/en/gallery" },
        { label: "Contact us", href: "/en/contact" },
      ],
    },
    legal: [
      { label: "Accessibility statement (in Hebrew)", href: accessibilityStatement },
      { label: "Terms of use (in Hebrew)", href: termsOfUse },
    ],
    rights: "All rights reserved.",
    footerAbout: "ADHDoTECH (קשב-טק, Israeli nonprofit no. 580815967) helps people with ADHD succeed in high-tech, through mentoring, a community and services for organizations.",
    blog: "Blog",
    backToBlog: "All posts",
    readMore: "Read more",
    minutesToRead: "min read",
    recording: "Watch the recording",
    membersArea: {
      instructions: "This page is for ADHDoTECH members. Type the shared password to open it.",
      passwordLabel: "Password",
      showPassword: "Show the password",
      remember: "Remember me on this device",
      wrongPassword: "That password is not right. Try again.",
      open: "Open",
      help: "Don't have the password?",
      helpLink: "Write to us",
      helpHref: mailto("Members Area password - ADHDoTECH website"),
      noscript: "Turn on JavaScript in your browser to open this page.",
    },
    boardPage: {
      instructions: "This page is for ADHDoTECH board members. Type the board password to open it.",
      helpHref: mailto("Board page password - ADHDoTECH website"),
    },
  },
};
