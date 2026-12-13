import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { BASE, NAV, SITE, pageHead, practiceJsonLd, websiteJsonLd, toFa } from "./site";

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return sourceFiles(p);
    if (!/\.(ts|tsx)$/.test(p)) return [];
    if (p.endsWith("routeTree.gen.ts") || p.endsWith(".test.ts") || p.endsWith(".test.tsx")) return [];
    return [p];
  });

const sources = sourceFiles(join(process.cwd(), "src"));

describe("ساعات کاری مطب", () => {
  it("شنبه تا چهارشنبه، ۱۶:۳۰ تا ۱۹:۳۰ اعلام می‌شود", () => {
    expect(SITE.hours[0]).toEqual({ day: "شنبه تا چهارشنبه", time: "۱۶:۳۰ تا ۱۹:۳۰" });
  });
});

describe("دریافت وقت مشاوره", () => {
  it("هیچ پیوندی به صفحهٔ رزرو وقت در کد نیست", () => {
    const hits = sources.filter((f) => readFileSync(f, "utf8").includes('to="/booking"'));
    expect(hits).toEqual([]);
  });

  it("منوی اصلی گزینهٔ رزرو وقت ندارد", () => {
    expect(NAV.some((n) => String(n.to).includes("booking"))).toBe(false);
  });
});

describe("نشانی اصلی سایت", () => {
  const ROUTES = [
    "/",
    "/orthodontics",
    "/treatments",
    "/journey",
    "/care",
    "/gallery",
    "/faq",
    "/contact",
  ];

  it("نشانی اصلی همان dr-pourkhameneh.lovable.app است", () => {
    expect(BASE).toBe("https://dr-pourkhameneh.lovable.app");
  });

  it("همهٔ نشانی‌های sitemap از همین نشانی اصلی‌اند", () => {
    const xml = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => m[1])
      .filter((l): l is string => Boolean(l));
    expect(locs.sort()).toEqual(ROUTES.map((r) => `${BASE}${r}`).sort());
    expect(locs.every((l) => l.startsWith(`${BASE}/`))).toBe(true);
  });

  it("robots.txt نقشهٔ سایت را از همین نشانی اصلی اعلام می‌کند", () => {
    const robots = readFileSync(join(process.cwd(), "public", "robots.txt"), "utf8");
    expect(robots).toContain(`Sitemap: ${BASE}/sitemap.xml`);
    expect(robots).not.toContain("dr-poorkhamane.lovable.app");
  });

  it("canonical هر صفحه نشانی کامل و absolute است", () => {
    const head = pageHead("آزمون", "توضیح", "/care");
    expect(head.links[0]?.href).toBe(`${BASE}/care`);
  });
});

describe("تلفن مطب", () => {
  it("شمارهٔ اعلام‌شده ذخیره شده و جای‌خالی نمانده", () => {
    expect(SITE.phone).toBe("045-33254806");
    expect(SITE.phone).not.toContain("[");
  });

  it("در نمایش با رقم فارسی نشان داده می‌شود", () => {
    expect(toFa(SITE.phone)).toBe("۰۴۵-۳۳۲۵۴۸۰۶");
  });
});

describe("دادهٔ ساختاریافتهٔ مطب", () => {
  it("فقط اطلاعات تأییدشدهٔ مطب و نشانی اصلی را منتشر می‌کند", () => {
    expect(practiceJsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "Dentist",
      "@id": "https://dr-pourkhameneh.lovable.app/#practice",
      name: "مطب دکتر پورخامنه",
      alternateName: [
        "مطب پورخامنه", "دکتر پور خامنه", "دکتر پورخامنه",
        "Pourkhamaneh", "Pour Khamaneh", "Poorkhamaneh", "Poor Khamaneh",
        "Pourkhamane", "Poorkhamane",
      ],
      url: "https://dr-pourkhameneh.lovable.app/",
      telephone: "045-33254806",
      address: {
        "@type": "PostalAddress",
        streetAddress: "میدان ورزش، خیابان پاسداران، ساختمان ارم، طبقه دوم",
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
    });
  });
});

describe("Clinic name variants", () => {
  it("identifies the canonical website with only the requested genuine name variants", () => {
    expect(websiteJsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://dr-pourkhameneh.lovable.app/#website",
      name: "مطب دکتر پورخامنه",
      url: "https://dr-pourkhameneh.lovable.app/",
      alternateName: [
        "مطب پورخامنه", "دکتر پور خامنه", "دکتر پورخامنه",
        "Pourkhamaneh", "Pour Khamaneh", "Poorkhamaneh", "Poor Khamaneh",
        "Pourkhamane", "Poorkhamane",
      ],
      publisher: { "@id": "https://dr-pourkhameneh.lovable.app/#practice" },
    });
  });
});