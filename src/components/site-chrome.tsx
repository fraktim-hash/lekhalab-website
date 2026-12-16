"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ChevronDown, Globe, LogOut, Mail, Menu, MessageCircle, MessageSquare, Phone, User, X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { BRAND, CONTACT } from "@/lib/content";

type Me = { name: string; role: string } | null;

function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label={BRAND.name}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-900/20 sm:h-10 sm:w-10">
        <span className="text-lg font-extrabold leading-none">L</span>
      </span>
      <span className="min-w-0 leading-tight">
        <span className={`block text-base font-extrabold tracking-tight sm:text-lg ${light ? "text-white" : "text-[#0b2545]"}`}>{BRAND.name}</span>
        <span className={`${compact ? "hidden sm:block" : "block"} truncate text-[10px] font-semibold tracking-[.12em] ${light ? "text-slate-400" : "text-emerald-700"}`}>{BRAND.tagline}</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [me, setMe] = useState<Me>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setAccountOpen(false);
  }

  useEffect(() => {
    fetch("/api/auth/me").then((r) => (r.ok ? r.json() : null)).then((d) => setMe(d?.user ?? null)).catch(() => {});
  }, [pathname]);

  // Mobile menu: lock page scroll, close on Escape, close when resized up to desktop.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Desktop account dropdown: close on outside click or Escape.
  useEffect(() => {
    if (!accountOpen) return;
    const onClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setAccountOpen(false); };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [accountOpen]);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/portfolio", label: t("nav.portfolio") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const accountHref = me ? (me.role === "admin" ? "/admin" : "/dashboard") : "/login";
  const accountLabel = me ? (me.role === "admin" ? t("nav.admin") : t("nav.dashboard")) : `${t("nav.login")} / ${t("auth.signup")}`;

  const logout = async () => {
    await fetch("/api/auth/me", { method: "DELETE" });
    setMe(null);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-3 sm:h-[70px]">
        <Logo compact />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${pathname === l.href ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:text-[#0b2545]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button onClick={() => setLang(lang === "bn" ? "en" : "bn")} className="flex h-10 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 text-xs font-bold text-[#0b2545] hover:border-emerald-400 hover:bg-emerald-50" aria-label="Toggle language">
            <Globe className="h-4 w-4" /> {lang === "bn" ? "EN" : "বাং"}
          </button>
          <Link href="/order" className="btn btn-primary hidden h-10 whitespace-nowrap !px-4 !py-0 !text-sm sm:inline-flex">
            {t("nav.order")} <ArrowRight className="h-4 w-4" />
          </Link>
          <div ref={accountRef} className="relative hidden xl:block">
            <button onClick={() => setAccountOpen((v) => !v)} aria-expanded={accountOpen} aria-haspopup="menu" className="flex h-10 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-3 text-sm font-semibold text-[#0b2545] hover:border-emerald-400">
              {me ? me.name.split(" ")[0] : t("nav.login")} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${accountOpen ? "rotate-180" : ""}`} />
            </button>
            {accountOpen && (
              <div role="menu" className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                {me ? (
                  <>
                    <Link href={accountHref} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{accountLabel}</Link>
                    {me.role === "admin" && <Link href="/dashboard" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{t("nav.dashboard")}</Link>}
                    <button onClick={logout} className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">{t("nav.logout")}</button>
                  </>
                ) : (
                  <Link href="/login" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{accountLabel}</Link>
                )}
              </div>
            )}
          </div>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-[#0b2545] hover:border-emerald-400 xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        // Positioned under the header (not `fixed`: the header's backdrop-blur would trap fixed children).
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-70px)] xl:hidden">
          <button aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 cursor-default bg-[#071a30]/50 backdrop-blur-[2px]" />
          <div id="mobile-menu" className="relative max-h-full overflow-y-auto overscroll-contain border-t border-slate-100 bg-white shadow-2xl">
            <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile">
              {links.map((l) => (
                <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold ${pathname === l.href ? "bg-emerald-50 text-emerald-700" : "text-slate-700 hover:bg-slate-50"}`}>
                  {l.label}
                  <ArrowRight className={`h-4 w-4 ${pathname === l.href ? "text-emerald-600" : "text-slate-300"}`} />
                </Link>
              ))}
              <div className="my-3 h-px bg-slate-100" />
              <div className="grid gap-2 sm:grid-cols-2">
                <Link href="/order" className="btn btn-primary w-full">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
                <Link href={accountHref} className="btn btn-outline w-full"><User className="h-4 w-4" /> {accountLabel}</Link>
              </div>
              {me && (
                <button onClick={logout} className="mt-1 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50">
                  <LogOut className="h-4 w-4" /> {t("nav.logout")}
                </button>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold hover:text-emerald-700"><MessageCircle className="h-4 w-4 text-emerald-600" /> WhatsApp</a>
                <a href={CONTACT.phoneHref} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold hover:text-emerald-700"><Phone className="h-4 w-4 text-emerald-600" /> {CONTACT.phone}</a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-[#081d36] text-slate-300">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 md:py-14 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">{t("footer.tagline")}</p>
          <div className="mt-5 flex gap-2">
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><MessageCircle className="h-4 w-4" /></a>
            <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><MessageSquare className="h-4 w-4" /></a>
            <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 hover:bg-emerald-600"><Mail className="h-4 w-4" /></a>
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
            <li><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-400"><MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />{CONTACT.whatsappDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 break-all hover:text-emerald-400"><Mail className="h-4 w-4 shrink-0 text-emerald-400" />{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-emerald-400"><Phone className="h-4 w-4 shrink-0 text-emerald-400" />{CONTACT.phone}</a></li>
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
        <div className="container-x flex flex-col gap-2 py-5 pr-20 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:pr-24">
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
      className="wa-pulse fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14">
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
