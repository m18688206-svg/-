import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE, pageHead, toFa } from "@/lib/site";
import { SectionHead } from "@/components/site/Bits";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("تماس با ما", "اطلاعات تماس، نشانی و ساعات کاری مطب.", "/contact"),
  component: Page,
});

function Page() {
  return (
    <section className="container-site py-14">
      <SectionHead eyebrow="تماس" title="ارتباط با مطب" />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-soft space-y-4 p-6">
          <p className="flex items-center gap-3"><Phone className="size-5 text-teal" aria-hidden />{toFa(SITE.phone)}</p>
          <p className="flex items-center gap-3"><Mail className="size-5 text-teal" aria-hidden />{SITE.email}</p>
          <p className="flex items-center gap-3"><MapPin className="size-5 shrink-0 text-teal" aria-hidden />{SITE.address}</p>
          <div><p className="flex items-center gap-3 font-bold text-primary"><Clock className="size-5 text-teal" aria-hidden />ساعات کاری</p>
            <ul className="mt-2 space-y-1 text-sm">{SITE.hours.map((h) => <li key={h.day}>{h.day}: {h.time}</li>)}</ul></div>
        </div>
        <div className="grid min-h-64 place-items-center rounded-3xl border-2 border-dashed border-border bg-ivory p-6 text-center text-muted-foreground"><div><MapPin className="mx-auto size-8" aria-hidden /><p className="mt-2">نقشهٔ موقعیت مطب هنوز اضافه نشده است.</p></div></div>
      </div>
    </section>
  );
}