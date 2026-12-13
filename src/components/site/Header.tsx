import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Smile, Phone } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-3 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">پرش به محتوای اصلی</a>
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary text-mint-strong"><Smile className="size-6" aria-hidden /></span>
          <span className="min-w-0 max-w-64 leading-tight">
            <span className="block text-sm font-extrabold sm:text-base text-primary">{SITE.name}</span>
            <span className="block text-xs text-muted-foreground">{SITE.tagline}</span>
          </span>
        </Link>
        <nav aria-label="منوی اصلی" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary" activeProps={{ className: "bg-secondary !text-primary font-bold" }}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/contact" className="btn-primary hidden !min-h-11 !px-5 text-sm sm:inline-flex"><Phone className="size-4" aria-hidden />تماس با مطب</Link>
          <button type="button" className="grid size-11 place-items-center rounded-full border border-border bg-card text-primary lg:hidden" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="منوی موبایل" className="border-t border-border bg-background lg:hidden">
          <ul className="container-site grid gap-1 py-3">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-secondary" activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-primary font-bold" }}>{n.label}</Link>
              </li>
            ))}
            <li><Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">تماس با مطب</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}