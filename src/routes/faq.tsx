import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { pageHead } from "@/lib/site";
import { SectionHead, Disclaimer } from "@/components/site/Bits";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("پرسش‌های رایج ارتودنسی", "پاسخ‌های کلی دربارهٔ درد، مدت درمان، فاصلهٔ جلسات، غذا، تمیزکردن، نگهدارنده و سن مناسب ارتودنسی.", "/faq"),
  component: Page,
});

const faqs = [
  ["آیا ارتودنسی درد دارد؟", "بسیاری از افراد پس از نصب یا تنظیم دستگاه چند روز احساس فشار یا ناراحتی دارند که معمولاً به‌تدریج کم می‌شود. اگر درد شدید یا ماندگار بود، با متخصص خود تماس بگیرید."],
  ["درمان چقدر طول می‌کشد؟", "مدت درمان برای هر فرد متفاوت است و به نوع مشکل، روش و همکاری شما بستگی دارد. متخصص پس از معاینه برآوردی ارائه می‌دهد."],
  ["هر چند وقت یک بار باید مراجعه کنم؟", "فاصلهٔ جلسات پیگیری را متخصص بر اساس روش درمان و پیشرفت شما تعیین می‌کند."],
  ["در دوران درمان چه چیزهایی بخورم؟", "از خوراکی‌های سفت، چسبناک و شیرین پرهیز کنید و غذا را به تکه‌های کوچک ببرید. توصیه‌های اختصاصی را از متخصص بپرسید."],
  ["چطور دندان‌ها و دستگاه را تمیز کنم؟", "با خمیردندان فلورایددار مسواک بزنید و از برس بین‌دندانی استفاده کنید. راهنمای مراقبت سایت را ببینید و دستورات متخصص را دنبال کنید."],
  ["آیا بعد از درمان به نگهدارنده نیاز دارم؟", "تقریباً همیشه بله؛ دندان‌ها تمایل به بازگشت دارند. نوع و مدت استفاده را متخصص تعیین می‌کند."],
  ["اگر براکت یا سیم شکست چه کنم؟", "با مطب تماس بگیرید و دستگاه را خودتان تعمیر نکنید. قطعات جداشده را نگه دارید و همراه بیاورید."],
  ["ارتودنسی برای چه سنی مناسب است؟", "ارتودنسی در کودکان، نوجوانان و بزرگسالان ممکن است، به شرط سلامت دندان و لثه. مناسب‌بودن آن فقط با معاینه مشخص می‌شود."],
];

function Page() {
  return (
    <section className="container-site max-w-3xl py-14">
      <SectionHead eyebrow="پرسش‌ها" title="پرسش‌های رایج" intro="پاسخ‌ها کلی‌اند؛ برای شرایط خود با ارتودنتیست مشورت کنید." />
      <Accordion type="single" collapsible className="card-soft px-5">
        {faqs.map(([q, a], i) => (
          <AccordionItem key={q} value={`q${i}`}><AccordionTrigger className="text-right text-base font-bold text-primary">{q}</AccordionTrigger><AccordionContent className="leading-8 text-muted-foreground">{a}</AccordionContent></AccordionItem>
        ))}
      </Accordion>
      <div className="mt-8"><Disclaimer /></div>
    </section>
  );
}