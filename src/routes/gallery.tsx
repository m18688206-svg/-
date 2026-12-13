import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { IMG, pageHead } from "@/lib/site";
import { SectionHead } from "@/components/site/Bits";
import { SmartImage } from "@/components/site/SmartImage";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("گالری تصاویر", "گالری تصاویر انواع بریس، الاینر و نگهدارنده، ابزار مراقبت دهان، مشاوره و فضای مطب.", "/gallery"),
  component: Page,
});

const cats = ["همه", "انواع بریس", "ابزار مراقبت دهان", "مشاوره", "الاینر و نگهدارنده", "فضای مطب"] as const;
const photos = [
  { src: IMG.metalBraces, cat: "انواع بریس", cap: "نمای نزدیک بریس فلزی" },
  { src: IMG.ceramicBraces, cat: "انواع بریس", cap: "لبخند با بریس" },
  { src: IMG.smileBraces, cat: "انواع بریس", cap: "لبخند شاد در دوران درمان" },
  { src: IMG.braceSmileStreet, cat: "انواع بریس", cap: "زندگی روزمره با بریس" },
  { src: IMG.castBrackets, cat: "انواع بریس", cap: "مدل آموزشی با براکت" },
  { src: IMG.toothbrushes, cat: "ابزار مراقبت دهان", cap: "مسواک‌های بامبو" },
  { src: IMG.dentalCheck, cat: "ابزار مراقبت دهان", cap: "معاینه و تمیزکاری دندان" },
  { src: IMG.xray, cat: "مشاوره", cap: "بررسی تصاویر رادیوگرافی" },
  { src: IMG.scanTablet, cat: "مشاوره", cap: "بررسی اسکن دیجیتال" },
  { src: IMG.braceCheck, cat: "مشاوره", cap: "جلسهٔ پیگیری" },
  { src: IMG.alignerHold, cat: "الاینر و نگهدارنده", cap: "الاینر شفاف" },
  { src: IMG.alignerInsert, cat: "الاینر و نگهدارنده", cap: "گذاشتن الاینر" },
  { src: IMG.alignerModel, cat: "الاینر و نگهدارنده", cap: "الاینر و مدل دندان" },
  { src: IMG.retainerCase, cat: "الاینر و نگهدارنده", cap: "نگهدارنده و جعبهٔ آن" },
  { src: IMG.clinicRoom, cat: "فضای مطب", cap: "اتاق درمان روشن" },
  { src: IMG.clinicRoom2, cat: "فضای مطب", cap: "یونیت دندانپزشکی" },
  { src: IMG.clinicChair, cat: "فضای مطب", cap: "فضای آرام درمان" },
];

function Page() {
  const [cat, setCat] = useState<(typeof cats)[number]>("همه");
  const list = cat === "همه" ? photos : photos.filter((p) => p.cat === cat);
  return (
    <section className="container-site py-14">
      <SectionHead eyebrow="گالری" title="تصاویر" intro="تصاویر نمونه برای آشنایی هستند و نتیجهٔ درمان بیماران مطب را نشان نمی‌دهند." />
      <div role="group" aria-label="دسته‌بندی تصاویر" className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary"}`}>{c}</button>)}
      </div>
      {list.length === 0 ? <p className="text-center text-muted-foreground">تصویری در این دسته نیست.</p> : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {list.map((p) => (
            <figure key={p.src} className="card-soft overflow-hidden">
              <SmartImage src={p.src} alt={p.cap} className="aspect-square" />
              <figcaption className="p-3 text-sm"><span className="font-bold text-primary">{p.cap}</span><span className="block text-xs text-muted-foreground">{p.cat}</span></figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}