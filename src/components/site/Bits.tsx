import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Info, Phone } from "lucide-react";
import { SmartImage } from "./SmartImage";

export function PageHero({ eyebrow, title, intro, image, alt }: { eyebrow: string; title: string; intro: string; image: string; alt: string }) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="container-site grid items-center gap-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div className="animate-rise">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-primary md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">{intro}</p>
        </div>
        <SmartImage src={image} alt={alt} eager className="aspect-[4/3] rounded-[2rem] shadow-soft" />
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-8 text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function Disclaimer({ children }: { children?: ReactNode }) {
  return (
    <aside role="note" className="flex gap-3 rounded-2xl border border-mint-strong/40 bg-mint/60 p-4 text-sm leading-7 text-foreground">
      <Info className="mt-1 size-5 shrink-0 text-accent-foreground" aria-hidden />
      <p>{children ?? "اطلاعات این صفحه صرفاً جنبهٔ آموزشی و عمومی دارد و جایگزین معاینهٔ بالینی، تشخیص یا توصیهٔ درمانی متخصص نیست. مناسب‌بودن هر روش درمانی فقط پس از معاینه توسط ارتودنتیست یا دندانپزشک واجد صلاحیت مشخص می‌شود."}</p>
    </aside>
  );
}

export function CtaBand() {
  return (
    <section className="container-site py-16">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-center text-primary-foreground md:px-12">
        <div className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-teal/30 blur-3xl" />
        <h2 className="relative text-2xl font-extrabold md:text-3xl">برای شروع، یک گفت‌وگوی بدون عجله کافی است</h2>
        <p className="relative mx-auto mt-3 max-w-xl leading-8 opacity-85">نشانی و ساعات کاری مطب در صفحهٔ تماس آمده است.</p>
        <Link to="/contact" className="btn-mint relative mt-7"><Phone className="size-5" aria-hidden />اطلاعات تماس و ساعات کاری</Link>
      </div>
    </section>
  );
}