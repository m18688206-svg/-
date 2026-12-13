import { createFileRoute } from "@tanstack/react-router";
import { Grid3x3, MoveHorizontal, AlignVerticalSpaceAround, Search, UserCheck } from "lucide-react";
import { IMG, pageHead } from "@/lib/site";
import { PageHero, SectionHead, Disclaimer, CtaBand } from "@/components/site/Bits";
import { SmartImage } from "@/components/site/SmartImage";

export const Route = createFileRoute("/orthodontics")({
  head: () => pageHead("ارتودنسی چیست؟", "ارتودنسی چیست، چرا ارزیابی تخصصی اهمیت دارد و نگرانی‌های رایج مانند شلوغی، فاصله و ناهماهنگی بایت.", "/orthodontics"),
  component: Page,
});

const concerns = [
  { icon: Grid3x3, title: "شلوغی دندان‌ها (Crowding)", text: "وقتی فضای کافی برای قرارگیری دندان‌ها وجود ندارد، ممکن است روی هم بیفتند یا چرخیده باشند. این وضعیت می‌تواند تمیزکردن دندان‌ها را دشوارتر کند." },
  { icon: MoveHorizontal, title: "فاصلهٔ بین دندان‌ها (Spacing)", text: "فاصله‌ها ممکن است به‌دلیل اندازهٔ دندان‌ها، دندان ازدست‌رفته یا عادت‌های خاص ایجاد شوند. علت فاصله در معاینه بررسی می‌شود." },
  { icon: AlignVerticalSpaceAround, title: "ناهماهنگی بایت (Bite)", text: "شامل جلوزدگی دندان‌های بالا، عقب‌بودن فک پایین، کراس‌بایت یا اپن‌بایت است؛ یعنی دندان‌های بالا و پایین به‌درستی روی هم قرار نمی‌گیرند." },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="آشنایی" title="ارتودنسی چیست؟" intro="ارتودنسی شاخه‌ای از دندانپزشکی است که به اصلاح موقعیت دندان‌ها و رابطهٔ فک‌ها می‌پردازد. هدف آن می‌تواند بهبود سلامت دهان، عملکرد جویدن، سهولت تمیزکردن دندان‌ها و ظاهر لبخند باشد." image={IMG.xray} alt="متخصص در حال بررسی تصاویر رادیوگرافی دندان روی نمایشگر" />
      <section className="container-site py-16">
        <SectionHead eyebrow="نگرانی‌های رایج" title="چه مواردی معمولاً بررسی می‌شوند؟" />
        <div className="grid gap-5 md:grid-cols-3">
          {concerns.map((c) => (
            <article key={c.title} className="card-soft p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-mint text-teal"><c.icon className="size-6" aria-hidden /></span>
              <h3 className="mt-5 text-lg font-bold text-primary">{c.title}</h3>
              <p className="mt-2 leading-8 text-muted-foreground">{c.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-ivory py-16">
        <div className="container-site grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">چرا ارزیابی مهم است؟</p>
            <h2 className="mt-3 text-2xl font-extrabold text-primary md:text-3xl">ظاهر لبخند همهٔ ماجرا را نشان نمی‌دهد</h2>
            <ul className="mt-6 space-y-4 leading-8 text-muted-foreground">
              <li className="flex gap-3"><Search className="mt-1.5 size-5 shrink-0 text-teal" aria-hidden />سلامت دندان‌ها و لثه باید پیش از شروع ارتودنسی بررسی شود؛ پوسیدگی یا بیماری لثه معمولاً ابتدا باید درمان شود.</li>
              <li className="flex gap-3"><Search className="mt-1.5 size-5 shrink-0 text-teal" aria-hidden />رابطهٔ فک‌ها، رشد (در کودکان و نوجوانان) و وضعیت ریشه‌ها در انتخاب روش تأثیر دارد.</li>
              <li className="flex gap-3"><Search className="mt-1.5 size-5 shrink-0 text-teal" aria-hidden />گاهی درمان ارتودنسی لازم نیست یا زمان مناسب آن بعداً است؛ ارزیابی به تصمیم آگاهانه کمک می‌کند.</li>
            </ul>
          </div>
          <SmartImage src={IMG.clinicianMirror} alt="دندانپزشک با ماسک و آینهٔ دندانپزشکی آمادهٔ معاینه" className="aspect-[4/3] rounded-[2rem] shadow-soft" />
        </div>
      </section>
      <section className="container-site py-16">
        <div className="card-soft flex flex-col gap-4 border-teal/30 p-6 md:flex-row md:items-center md:p-8">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-mint-strong"><UserCheck className="size-7" aria-hidden /></span>
          <div>
            <h2 className="text-xl font-bold text-primary">تعیین مناسب‌بودن درمان فقط با متخصص است</h2>
            <p className="mt-2 leading-8 text-muted-foreground">تنها یک ارتودنتیست یا دندانپزشک واجد صلاحیت، پس از معاینهٔ حضوری، می‌تواند تشخیص دهد که آیا درمان ارتودنسی برای شما لازم و مناسب است و کدام روش گزینهٔ معقول‌تری است. مطالب این صفحه برای خودتشخیصی نیست.</p>
          </div>
        </div>
        <div className="mt-8"><Disclaimer /></div>
      </section>
      <CtaBand />
    </>
  );
}