import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { NAV, SITE, toFa } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-8 bg-primary text-primary-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">{SITE.name}</p>
          <p className="mt-3 text-sm leading-7 opacity-80">اطلاعات این وب‌سایت آموزشی است و جایگزین معاینه، تشخیص یا توصیهٔ درمانی متخصص نیست.</p>
        </div>
        <nav aria-label="پیوندهای پانویس">
          <p className="font-bold">دسترسی سریع</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm opacity-90">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-mint-strong">{n.label}</Link></li>)}
          </ul>
        </nav>
        <div className="space-y-3 text-sm">
          <p className="font-bold">اطلاعات تماس</p>
          <p className="flex items-center gap-2 opacity-90"><Phone className="size-4 shrink-0" aria-hidden />{toFa(SITE.phone)}</p>
          <p className="flex items-center gap-2 opacity-90"><Mail className="size-4 shrink-0" aria-hidden />{SITE.email}</p>
          <p className="flex items-center gap-2 opacity-90"><MapPin className="size-4 shrink-0" aria-hidden />{SITE.address}</p>
          <p className="flex items-center gap-2 opacity-90"><Clock className="size-4 shrink-0" aria-hidden />{SITE.hours[0]?.day}: {SITE.hours[0]?.time}</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-70">© {SITE.name} — همهٔ متن‌ها و اطلاعات تماس قابل ویرایش هستند.</div>
    </footer>
  );
}