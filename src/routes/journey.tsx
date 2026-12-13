import { createFileRoute } from "@tanstack/react-router";
import { MessagesSquare, ScanLine, ClipboardList, Wrench, CalendarClock, ShieldCheck, Hourglass } from "lucide-react";
import { IMG, pageHead, toFa } from "@/lib/site";
import { PageHero, Disclaimer, CtaBand } from "@/components/site/Bits";

export const Route = createFileRoute("/journey")({
  head: () => pageHead("مراحل درمان ارتودنسی", "مسیر درمان ارتودنسی گام‌به‌گام: مشاوره، معاینه، برنامهٔ درمان، نصب دستگاه، پیگیری‌ها و مرحلهٔ نگهدارنده.", "/journey"),
  component: Page,
});

const steps = [
  { icon: MessagesSquare, title: "اولین مشاوره", text: "گفت‌وگو دربارهٔ نگرانی‌ها، سابقهٔ پزشکی و دندانی و انتظارات شما، و بررسی اولیهٔ دندان‌ها و بایت." },
  { icon: ScanLine, title: "معاینه و ثبت سوابق", text: "در صورت نیاز بالینی، عکس‌های صورت و دندان، رادیوگرافی، قالب یا اسکن دیجیتال تهیه می‌شود." },
  { icon: ClipboardList, title: "برنامهٔ درمان شخصی", text: "متخصص گزینه‌های ممکن، مزایا، محدودیت‌ها، خطرهای احتمالی، مسئولیت‌های شما و هزینه‌ها را توضیح می‌دهد تا تصمیم آگاهانه بگیرید." },
  { icon: Wrench, title: "نصب یا شروع دستگاه", text: "بریس نصب یا الاینرها تحویل داده می‌شود و نحوهٔ مراقبت، تمیزکردن و تغذیه آموزش داده می‌شود." },
  { icon: CalendarClock, title: "جلسات پیگیری دوره‌ای", text: "در فواصلی که متخصص تعیین می‌کند، پیشرفت بررسی و دستگاه تنظیم می‌شود. فاصلهٔ جلسات به روش درمان بستگی دارد." },
  { icon: ShieldCheck, title: "پایان درمان و نگهدارنده", text: "پس از برداشتن دستگاه، نگهدارنده تحویل داده می‌شود تا دندان‌ها در موقعیت جدید باقی بمانند؛ پیروی از دستورات آن اهمیت زیادی دارد." },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="مسیر درمان" title="از اولین گفت‌وگو تا نگهداری نتیجه" intro="درمان ارتودنسی یک فرایند مرحله‌ای است. آگاهی از این مراحل کمک می‌کند با آمادگی و انتظارات واقع‌بینانه وارد درمان شوید." image={IMG.braceCheck} alt="متخصص در حال بررسی بریس بیمار در جلسهٔ پیگیری" />
      <section className="container-site py-16">
        <ol className="relative mx-auto max-w-3xl space-y-6 before:absolute before:bottom-6 before:right-7 before:top-6 before:w-0.5 before:bg-border">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-xl font-extrabold text-mint-strong shadow-soft">{toFa(i + 1)}</span>
              <div className="card-soft flex-1 p-5 md:p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-primary"><s.icon className="size-5 text-teal" aria-hidden />{s.title}</h2>
                <p className="mt-2 leading-8 text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 flex max-w-3xl gap-3 rounded-2xl bg-ivory p-5">
          <Hourglass className="mt-1 size-5 shrink-0 text-teal" aria-hidden />
          <p className="leading-8"><strong className="text-primary">مدت درمان ثابت نیست.</strong> طول درمان به نوع و شدت مشکل، روش انتخابی، پاسخ بدن و میزان همکاری شما بستگی دارد و برای هر فرد متفاوت است. متخصص پس از ارزیابی، برآوردی تقریبی ارائه می‌دهد.</p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl"><Disclaimer /></div>
      </section>
      <CtaBand />
    </>
  );
}