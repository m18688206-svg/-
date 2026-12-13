import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, ArrowLeft, Stethoscope, ClipboardList, MessagesSquare, ShieldCheck, Sparkles, Layers, Route as RouteIcon, HeartPulse } from "lucide-react";
import { IMG, pageHead, websiteJsonLd } from "@/lib/site";
import { SmartImage } from "@/components/site/SmartImage";
import { SectionHead, Disclaimer, CtaBand } from "@/components/site/Bits";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("لبخندی سالم، با برنامه‌ای درست", "آشنایی با ارتودنسی، انواع بریس و الاینر شفاف، مراحل درمان و راهنمای مراقبت در مطب دکتر پورخامنه.", "/"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(websiteJsonLd) }],
  }),
  component: Home,
});

const trust = [
  { icon: Stethoscope, title: "ارزیابی پیش از هر تصمیم", text: "پیشنهاد درمان فقط پس از معاینه و بررسی شرایط دهان و دندان مطرح می‌شود." },
  { icon: MessagesSquare, title: "توضیح شفاف گزینه‌ها", text: "مزایا، محدودیت‌ها، خطرها و هزینه‌ها پیش از شروع با شما گفت‌وگو می‌شود." },
  { icon: ClipboardList, title: "برنامهٔ متناسب با هر فرد", text: "هیچ روش یکسانی برای همه وجود ندارد؛ برنامه بر اساس نیاز شما تنظیم می‌شود." },
  { icon: ShieldCheck, title: "پیگیری و نگهداری نتیجه", text: "جلسات پیگیری و مرحلهٔ نگهدارنده بخش مهمی از هر درمان ارتودنسی است." },
];

const explore = [
  { to: "/orthodontics", icon: Sparkles, title: "ارتودنسی چیست؟", text: "نگرانی‌های رایج و اهمیت ارزیابی تخصصی", img: IMG.xray, alt: "متخصص در حال بررسی تصاویر رادیوگرافی دندان" },
  { to: "/treatments", icon: Layers, title: "انواع درمان", text: "بریس فلزی، سرامیکی، لینگوال، الاینر و پلاک", img: IMG.alignerHold, alt: "الاینر شفاف ارتودنسی در دست" },
  { to: "/journey", icon: RouteIcon, title: "مسیر درمان", text: "از اولین مشاوره تا مرحلهٔ نگهدارنده", img: IMG.braceCheck, alt: "بررسی بریس بیمار در جلسهٔ پیگیری" },
  { to: "/care", icon: HeartPulse, title: "راهنمای مراقبت", text: "مسواک، نخ و برس بین‌دندانی و تغذیه", img: IMG.toothbrushes, alt: "مسواک‌های بامبو در لیوان شیشه‌ای" },
] as const;

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="container-site grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div className="animate-rise">
            <p className="eyebrow">مطب ارتودنسی</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.35] text-primary md:text-6xl">لبخندی سالم، <span className="text-teal">با برنامه‌ای درست</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-9 text-muted-foreground">ارتودنسی فقط به زیبایی لبخند مربوط نیست؛ به نظم دندان‌ها، نحوهٔ بسته‌شدن فک‌ها و سلامت بلندمدت دهان هم مربوط است. هر درمان با یک ارزیابی دقیق و گفت‌وگویی روشن آغاز می‌شود.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary"><Phone className="size-5" aria-hidden />تماس با مطب</Link>
              <Link to="/treatments" className="btn-ghost">آشنایی با درمان‌ها<ArrowLeft className="size-5" aria-hidden /></Link>
            </div>
          </div>
          <div className="relative animate-rise [animation-delay:150ms]">
            <SmartImage src={IMG.heroSmile} alt="زن جوان خندان با بریس ارتودنسی" eager className="aspect-[4/5] rounded-[2.5rem] shadow-soft md:aspect-[5/6]" />
            <div className="card-soft absolute -bottom-5 right-4 flex max-w-[16rem] items-center gap-3 p-4 md:-right-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mint text-teal"><Stethoscope className="size-5" aria-hidden /></span>
              <p className="text-sm font-medium leading-6">هر برنامهٔ درمانی پس از معاینهٔ حضوری تعیین می‌شود.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <SectionHead eyebrow="رویکرد ما" title="آنچه در مطب انتظارش را دارید" intro="این‌ها اصول کلی مراقبت ارتودنسی مسئولانه است، نه وعدهٔ نتیجه." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <article key={t.title} className="card-soft p-6 transition-transform hover:-translate-y-1">
              <span className="grid size-12 place-items-center rounded-2xl bg-mint text-teal"><t.icon className="size-6" aria-hidden /></span>
              <h3 className="mt-5 text-lg font-bold text-primary">{t.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-site">
          <SectionHead eyebrow="راهنمای سایت" title="بیشتر بدانید" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e) => (
              <Link key={e.to} to={e.to} className="group card-soft overflow-hidden">
                <SmartImage src={e.img} alt={e.alt} className="aspect-[4/3] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                <div className="p-5">
                  <h3 className="flex items-center gap-2 font-bold text-primary"><e.icon className="size-5 text-teal" aria-hidden />{e.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{e.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-teal">مطالعه<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <SmartImage src={IMG.clinicRoom} alt="فضای روشن و تمیز اتاق درمان دندانپزشکی" className="aspect-[4/3] rounded-[2rem] shadow-soft" />
        <div>
          <p className="eyebrow">اولین قدم</p>
          <h2 className="mt-3 text-2xl font-extrabold text-primary md:text-4xl">مشاوره یعنی شنیدن، بررسی و توضیح</h2>
          <p className="mt-5 leading-8 text-muted-foreground">در جلسهٔ مشاوره، نگرانی‌ها و انتظارات شما شنیده می‌شود و متخصص وضعیت دندان‌ها، لثه و بایت را بررسی می‌کند. در صورت نیاز بالینی، عکس، رادیوگرافی یا اسکن انجام می‌شود. سپس گزینه‌های ممکن ـ از جمله گزینهٔ عدم درمان ـ همراه با مزایا، محدودیت‌ها و هزینه‌ها توضیح داده می‌شود.</p>
          <p className="mt-5 leading-8 text-muted-foreground">نام مطب دکتر پورخامنه گاهی به صورت «پور خامنه» یا با حروف لاتین به صورت <span dir="ltr">Pourkhamaneh / Poorkhamaneh</span> نوشته می‌شود.</p>
          <Link to="/journey" className="btn-ghost mt-7">مراحل کامل درمان<ArrowLeft className="size-5" aria-hidden /></Link>
        </div>
      </section>

      <div className="container-site"><Disclaimer /></div>
      <CtaBand />
    </>
  );
}