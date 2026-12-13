// All editable clinic info lives here. Replace placeholders with real, verified details.
export const SITE = {
  name: "مطب دکتر پورخامنه",
  tagline: "مطب ارتودنسی",
  phone: "045-33254806",
  email: "[ایمیل مطب]",
  address: "میدان ورزش، خیابان پاسداران، ساختمان ارم، طبقه دوم",
  hours: [
    { day: "شنبه تا چهارشنبه", time: "۱۶:۳۰ تا ۱۹:۳۰" },
    { day: "پنجشنبه", time: "تعطیل" },
    { day: "جمعه و تعطیلات رسمی", time: "تعطیل" },
  ],
};

export const NAV = [
  { to: "/", label: "خانه" },
  { to: "/orthodontics", label: "ارتودنسی چیست" },
  { to: "/treatments", label: "انواع درمان" },
  { to: "/journey", label: "مراحل درمان" },
  { to: "/care", label: "راهنمای مراقبت" },
  { to: "/gallery", label: "گالری" },
  { to: "/faq", label: "پرسش‌های رایج" },
  { to: "/contact", label: "تماس" },
] as const;

const px = (id: number, w = 1200, h = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
const us = (id: string, w = 1200, h = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

export const IMG = {
  heroSmile: px(35537895, 1400, 1600),
  smileBraces: px(7090366),
  metalBraces: px(11492670),
  ceramicBraces: px(16961221),
  braceSmileStreet: px(5842010),
  bracketCuring: px(6529105),
  braceCheck: px(6528908),
  braceExam: px(19147369),
  retainerGloves: px(10896051),
  alignerModel: px(13207280),
  alignerHold: px(28470229),
  retainerCase: px(35000849),
  bracketLight: px(6529116),
  clinicianWork: px(6529122),
  castBrackets: px(13207278),
  alignerInsert: us("1609840114035-3c981b782dfe"),
  xray: us("1588776814546-1ffcf47267a5"),
  clinicRoom: us("1629909613654-28e377c37b09"),
  clinicRoom2: us("1629909615184-74f495363b67"),
  clinicChair: us("1598256989800-fe5f95da9787"),
  toothbrushes: us("1607613009820-a29f7bb81c04"),
  dentalCheck: us("1606811971618-4486d14f3f99"),
  scanTablet: us("1600170311833-c2cf5280ce49"),
  clinicianMirror: us("1606265752439-1f18756aa5fc"),
};

const FA = "۰۱۲۳۴۵۶۷۸۹";
export const toFa = (v: string | number) => String(v).replace(/\d/g, (d) => FA[Number(d)] ?? d);

// Canonical public origin. Keep in sync with public/sitemap.xml and public/robots.txt.
export const BASE = "https://dr-pourkhameneh.lovable.app";

export const clinicAlternateNames = [
  "مطب پورخامنه",
  "دکتر پور خامنه",
  "دکتر پورخامنه",
  "Pourkhamaneh",
  "Pour Khamaneh",
  "Poorkhamaneh",
  "Poor Khamaneh",
  "Pourkhamane",
  "Poorkhamane",
] as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE}/#website`,
  name: SITE.name,
  url: `${BASE}/`,
  alternateName: clinicAlternateNames,
  publisher: { "@id": `${BASE}/#practice` },
} as const;

// Only verified practice facts belong here; omit unknown city, country, email and credentials.
export const practiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${BASE}/#practice`,
  name: SITE.name,
  alternateName: clinicAlternateNames,
  url: `${BASE}/`,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "https://schema.org/Saturday",
      "https://schema.org/Sunday",
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
    ],
    opens: "16:30",
    closes: "19:30",
  },
} as const;

export const pageHead = (title: string, description: string, path: string) => ({
  meta: [
    { title: `${title} | ${SITE.name}` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | ${SITE.name}` },
    { property: "og:description", content: description },
    { property: "og:url", content: `${BASE}${path}` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: `${BASE}${path}` }],
});