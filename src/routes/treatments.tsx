import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { IMG, pageHead } from "@/lib/site";
import { PageHero, Disclaimer, CtaBand } from "@/components/site/Bits";
import { SmartImage } from "@/components/site/SmartImage";

export const Route = createFileRoute("/treatments")({
  head: () => pageHead("انواع درمان ارتودنسی", "توضیح بی‌طرفانهٔ بریس فلزی، سرامیکی، لینگوال، الاینر شفاف، دستگاه‌های متحرک و فانکشنال و نگهدارنده‌ها.", "/treatments"),
  component: Page,
});

const items = [
  { id: "metal", title: "بریس ثابت فلزی", img: IMG.metalBraces, alt: "نمای نزدیک لبخند با براکت‌های فلزی", text: "براکت‌های کوچک فلزی روی دندان‌ها چسبانده می‌شوند و با سیم به هم متصل‌اند. سیم به‌تدریج دندان‌ها را جابه‌جا می‌کند.", pros: ["برای طیف گسترده‌ای از مشکلات قابل استفاده است", "به همکاری روزانهٔ بیمار برای پوشیدن وابسته نیست"], cons: ["قابل‌مشاهده است", "تمیزکردن اطراف براکت‌ها دقت بیشتری می‌خواهد", "برخی خوراکی‌ها باید محدود شوند"] },
  { id: "ceramic", title: "بریس سرامیکی", img: IMG.ceramicBraces, alt: "زن خندان با بریس به رنگ نزدیک دندان", text: "عملکردی مشابه بریس فلزی دارد اما براکت‌ها شفاف یا هم‌رنگ دندان‌اند و کمتر به چشم می‌آیند.", pros: ["ظاهر کم‌جلوه‌تر", "قابلیت مشابه بریس ثابت در بسیاری از موارد"], cons: ["ممکن است شکننده‌تر یا حجیم‌تر باشد", "حلقه‌های کشی ممکن است رنگ بگیرند", "هزینه ممکن است بیشتر باشد"] },
  { id: "lingual", title: "بریس لینگوال (پشت دندان)", img: IMG.castBrackets, alt: "مدل دندانی با براکت‌های ارتودنسی در دست", text: "براکت‌ها روی سطح داخلی دندان‌ها قرار می‌گیرند و از روبه‌رو تقریباً دیده نمی‌شوند.", pros: ["از نمای روبه‌رو دیده نمی‌شود"], cons: ["برای همه مناسب نیست", "ممکن است در ابتدا روی گفتار و زبان اثر بگذارد", "تمیزکردن و تنظیم آن دشوارتر است", "معمولاً هزینهٔ بیشتری دارد"] },
  { id: "aligners", title: "الاینر شفاف", img: IMG.alignerHold, alt: "دست زن در حال نگه‌داشتن الاینر شفاف", text: "مجموعه‌ای از قالب‌های شفاف و قابل‌برداشت که هرکدام برای مدتی استفاده می‌شوند و به‌تدریج دندان‌ها را جابه‌جا می‌کنند.", pros: ["تقریباً نامرئی", "برای غذا خوردن و مسواک‌زدن برداشته می‌شود"], cons: ["برای همهٔ مشکلات مناسب نیست", "نتیجه به پوشیدن منظم در ساعات توصیه‌شده بستگی دارد", "احتمال گم‌شدن یا آسیب"] },
  { id: "removable", title: "دستگاه‌های متحرک و فانکشنال", img: IMG.retainerGloves, alt: "دستگاه شفاف دندانی در دستان دستکش‌پوش", text: "دستگاه‌های قابل‌برداشت که برای حرکات ساده‌تر یا، در کودکان و نوجوانان در حال رشد، برای کمک به اصلاح رابطهٔ فک‌ها به کار می‌روند.", pros: ["در برخی کودکان می‌تواند از رشد کمک بگیرد", "قابل‌برداشت برای تمیزکردن"], cons: ["کاربرد محدودتر", "کاملاً به همکاری و پوشیدن منظم وابسته است", "ممکن است در ابتدا روی گفتار اثر بگذارد"] },
  { id: "retainers", title: "نگهدارنده (ریتینر)", img: IMG.retainerCase, alt: "مرد خندان با نگهدارندهٔ شفاف و جعبهٔ آن", text: "پس از پایان حرکت دندان‌ها، نگهدارنده کمک می‌کند دندان‌ها به جای قبلی بازنگردند. می‌تواند ثابت (سیم پشت دندان) یا متحرک باشد.", pros: ["بخش اساسی حفظ نتیجهٔ درمان", "انواع ثابت و متحرک"], cons: ["معمولاً استفادهٔ طولانی‌مدت لازم است", "نیاز به مراقبت و بررسی دوره‌ای"] },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="انواع درمان" title="روش‌های رایج ارتودنسی" intro="هر روش مزایا و محدودیت‌های خود را دارد. انتخاب روش به نوع مشکل، سن، سلامت دهان، سبک زندگی و ترجیحات شما بستگی دارد و فقط پس از معاینه مشخص می‌شود." image={IMG.smileBraces} alt="زن خندان با بریس ارتودنسی" />
      <nav aria-label="فهرست درمان‌ها" className="container-site -mt-2 flex gap-2 overflow-x-auto py-6">
        {items.map((i) => <a key={i.id} href={`#${i.id}`} className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-secondary">{i.title}</a>)}
      </nav>
      <section className="container-site grid gap-6 pb-12 md:grid-cols-2">
        {items.map((i) => (
          <article key={i.id} id={i.id} className="card-soft scroll-mt-24 overflow-hidden">
            <SmartImage src={i.img} alt={i.alt} className="aspect-[16/10]" />
            <div className="p-6">
              <h2 className="text-xl font-extrabold text-primary">{i.title}</h2>
              <p className="mt-3 leading-8 text-muted-foreground">{i.text}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-mint/60 p-4">
                  <h3 className="text-sm font-bold text-primary">نکات مثبت</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-6">{i.pros.map((p) => <li key={p} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />{p}</li>)}</ul>
                </div>
                <div className="rounded-2xl bg-muted p-4">
                  <h3 className="text-sm font-bold text-primary">محدودیت‌ها</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-6">{i.cons.map((p) => <li key={p} className="flex gap-2"><Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />{p}</li>)}</ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
      <div className="container-site"><Disclaimer>مناسب‌بودن هر روش از فردی به فرد دیگر متفاوت است. این مقایسه کلی است و جایگزین توصیهٔ متخصص پس از معاینه نیست.</Disclaimer></div>
      <CtaBand />
    </>
  );
}