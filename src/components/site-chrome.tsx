"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight, ChevronDown, Globe, Mail, Menu, MessageCircle, MessageSquare, Phone, X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { BRAND, CONTACT } from "@/lib/content";

type Me = { name: string; role: string } | null;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-900/20">
        <span className="text-lg font-extrabold leading-none">L</span>
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-[#0b2545]"}`}>{BRAND.name}</span>
        <span className={`block text-[10px] font-semibold tracking-[.12em] ${light ? "text-slate-400" : "text-emerald-700"}`}>{BRAND.tagline}</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState<Me>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => (r.ok ? r.json() : null)).then((d) => setMe(d?.user ?? null)).catch(() => {});
  }, [pathname]);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/portfolio", label: t("nav.portfolio") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const logout = async () => {
    await fetch("/api/auth/me", { method: "DELETE" });
    setMe(null);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-x flex h-[70px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${pathname === l.href ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-[#0b2545]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "bn" ? "en" : "bn")} className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-bold text-[#0b2545] hover:border-emerald-400 hover:bg-emerald-50" aria-label="Toggle language">
            <Globe className="h-4 w-4" /> {lang === "bn" ? "EN" : "বাং"}
          </button>
          <Link href="/order" className="btn btn-primary hidden sm:inline-flex !px-4 !py-2.5 !text-sm">
            {t("nav.order")} <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="relative hidden sm:block">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#0b2545]">
                {me ? me.name.split(" ")[0] : t("nav.login")} <ChevronDown className="h-3.5 w-3.5" />
              </summary>
              <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                {me ? (
                  <>
                    <Link href={me.role === "admin" ? "/admin" : "/dashboard"} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{me.role === "admin" ? t("nav.admin") : t("nav.dashboard")}</Link>
                    {me.role === "admin" && <Link href="/dashboard" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{t("nav.dashboard")}</Link>}
                    <button onClick={logout} className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">{t("nav.logout")}</button>
                  </>
                ) : (
                  <Link href="/login" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{t("nav.login")} / {t("auth.signup")}</Link>
                )}
              </div>
            </details>
          </div>
          <button onClick={() => setOpen(!open)} className="rounded-lg border border-slate-200 p-2.5 text-[#0b2545] xl:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white xl:hidden">
          <nav className="container-x flex flex-col py-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === l.href ? "bg-emerald-50 text-emerald-700" : "text-slate-700"}`}>{l.label}</Link>
            ))}
            <div className="my-2 h-px bg-slate-100" />
            <Link href="/order" className="rounded-lg bg-emerald-600 px-3 py-2.5 text-center text-sm font-semibold text-white">{t("nav.order")}</Link>
            <Link href={me ? (me.role === "admin" ? "/admin" : "/dashboard") : "/login"} className="px-3 py-2.5 text-sm font-medium text-[#0b2545]">{me ? (me.role === "admin" ? t("nav.admin") : t("nav.dashboard")) : `${t("nav.login")} / ${t("auth.signup")}`}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-[#081d36] text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">{t("footer.tagline")}</p>
          <div className="mt-5 flex gap-2">
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><MessageCircle className="h-4 w-4" /></a>
            <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><MessageSquare className="h-4 w-4" /></a>
            <a href={`mailto:${CONTACT.email}`} className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">{t("footer.quick")}</h4>
          <ul className="space-y-2.5 text-sm">
            {[["/", t("nav.home")], ["/services", t("nav.services")], ["/pricing", t("nav.pricing")], ["/portfolio", t("nav.portfolio")], ["/about", t("nav.about")], ["/contact", t("nav.contact")]].map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-emerald-400">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm">
            <li><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400"><MessageCircle className="h-4 w-4 text-emerald-400" />{CONTACT.whatsappDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-emerald-400"><Mail className="h-4 w-4 text-emerald-400" />{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-emerald-400"><Phone className="h-4 w-4 text-emerald-400" />{CONTACT.phone}</a></li>
            <li className="text-slate-400">Dhaka, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">{t("footer.legal")}</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/terms" className="hover:text-emerald-400">{t("footer.terms")}</Link></li>
            <li><Link href="/privacy" className="hover:text-emerald-400">{t("footer.privacy")}</Link></li>
            <li><Link href="/refund" className="hover:text-emerald-400">{t("footer.refund")}</Link></li>
            <li><Link href="/dashboard" className="hover:text-emerald-400">{t("nav.dashboard")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {BRAND.name}. {t("common.allRights")}.</span>
          <span>Made for students & researchers in Bangladesh 🇧🇩</span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi LekhaLab, I need help with my assignment/data analysis.")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="wa-pulse fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
