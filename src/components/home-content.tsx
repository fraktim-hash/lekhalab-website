"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight, BarChart3, BookOpenCheck, Check, CheckCircle2, ChevronDown, Clock3,
  FileText, Headphones, Network, ShieldCheck, Sparkles, Star, Users,
} from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { CONTACT, FAQS, SERVICES } from "@/lib/content";

const iconMap = { file: FileText, chart: BarChart3, network: Network, book: BookOpenCheck };

type Review = { id: number; rating: number; body: string; name: string; service: string; createdAt: string };

export default function HomeContent() {
  const { t, lang } = useI18n();
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch("/api/reviews").then((r) => (r.ok ? r.json() : null)).then((d) => setReviews(d?.reviews ?? [])).catch(() => {});
  }, []);

  const stats = [
    { value: "2,400+", label: t("hero.trusted") },
    { value: "5,800+", label: t("hero.projects") },
    { value: "98%", label: t("hero.onTime") },
    { value: "24/7", label: t("hero.support") },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#103b5e] text-white">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <div className="animate-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" /> {t("hero.badge")}
            </span>
            <h1 className="mt-6 text-[clamp(2.1rem,5.2vw,3.7rem)] font-extrabold leading-[1.14] tracking-tight">
              {t("hero.title1")} <span className="text-emerald-400">{t("hero.title2")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">{t("hero.desc")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/order" className="btn btn-primary w-full !px-6 !py-3.5 sm:w-auto">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
              <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(pick(lang, "আমি ফ্রি কনসাল্টেশন চাই।", "I'd like a free consultation."))}`} target="_blank" rel="noreferrer" className="btn btn-light w-full !px-6 !py-3.5 sm:w-auto"><Headphones className="h-4 w-4 text-emerald-700" /> {t("common.freeConsult")}</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {[t("hero.point1"), t("hero.point2"), t("hero.point3")].map((p) => (
                <span key={p} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" />{p}</span>
              ))}
            </div>
          </div>

          <div className="relative animate-in lg:ml-auto lg:max-w-[460px]">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="rounded-xl bg-white p-5 text-slate-800 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">{pick(lang, "বিশ্লেষণের ফলাফল", "Analysis result")}</p>
                    <p className="mt-1 text-lg font-bold text-[#0b2545]">{pick(lang, "মডেল সারাংশ", "Model Summary")}</p>
                  </div>
                  <span className="chip chip-green">{pick(lang, "যাচাইকৃত", "Verified")}</span>
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    { k: "R²", v: "0.684", w: "72%" },
                    { k: pick(lang, "বিশ্বাসযোগ্যতা (α)", "Reliability (α)"), v: "0.891", w: "89%" },
                    { k: pick(lang, "p-value", "p-value"), v: "0.000", w: "95%" },
                  ].map((row) => (
                    <div key={row.k}>
                      <div className="mb-1 flex justify-between text-xs font-semibold"><span className="text-slate-500">{row.k}</span><span className="text-[#0b2545]">{row.v}</span></div>
                      <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700" style={{ width: row.w }} /></div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg bg-slate-50 p-3 text-center">
                  {[["SPSS", "✓"], ["SmartPLS", "✓"], ["Chapter 4", "✓"]].map(([a, b]) => (
                    <div key={a} className="text-[11px] font-semibold text-slate-600">{b} {a}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/20 bg-[#0d3b34] px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-2 text-emerald-300"><ShieldCheck className="h-5 w-5" /><span className="text-xs font-bold">{pick(lang, "১০০% গোপনীয়", "100% Confidential")}</span></div>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-black/10">
          <div className="container-x grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-emerald-400">{s.value}</div>
                <div className="mt-1 text-xs text-slate-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad bg-slate-50/70">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{t("services.eyebrow")}</span>
            <h2 className="h-section mt-3">{t("services.title")}</h2>
            <p className="mt-4 text-muted">{t("services.desc")}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <Link href={`/services#${s.slug}`} key={s.slug} className="card card-hover group flex flex-col p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#0b2545]">{pick(lang, s.title.bn, s.title.en)}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{pick(lang, s.short.bn, s.short.en)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">{t("common.learnMore")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow">{t("how.eyebrow")}</span>
            <h2 className="h-section mt-3">{t("how.title")}</h2>
          </div>
          <div className="relative mt-12 grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200 lg:block" />
            {[
              { n: "01", icon: FileText, d: t("how.s1"), x: t("how.s1d") },
              { n: "02", icon: CheckCircle2, d: t("how.s2"), x: t("how.s2d") },
              { n: "03", icon: Users, d: t("how.s3"), x: t("how.s3d") },
              { n: "04", icon: BookOpenCheck, d: t("how.s4"), x: t("how.s4d") },
            ].map((step, i) => (
              <div key={step.n} className="relative text-center">
                <div className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-2xl border-4 border-white bg-[#0b2545] text-white shadow-lg">
                  <step.icon className="h-7 w-7 text-emerald-400" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-[10px] font-bold">{i + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#0b2545]">{step.d}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-sm leading-relaxed text-muted">{step.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-pad bg-gradient-to-b from-slate-50 to-white">
        <div className="container-x grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <span className="eyebrow">{t("why.eyebrow")}</span>
            <h2 className="h-section mt-3">{t("why.title")}</h2>
            <p className="mt-5 text-muted">{pick(lang, "আমরা কেবল ফাইল তৈরি করি না; আপনার শিক্ষাগত যাত্রায় বিশ্বস্ত সহচর হতে চাই।", "We don't just create files — we aim to be a trusted partner in your academic journey.")}</p>
            <Link href="/about" className="btn btn-outline mt-7">{t("common.learnMore")} <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, k: "why.p1", d: "why.p1d" },
              { icon: Clock3, k: "why.p2", d: "why.p2d" },
              { icon: Users, k: "why.p3", d: "why.p3d" },
              { icon: CheckCircle2, k: "why.p4", d: "why.p4d" },
              { icon: Sparkles, k: "why.p5", d: "why.p5d" },
              { icon: Headphones, k: "why.p6", d: "why.p6d" },
            ].map((item) => (
              <div key={item.k} className="card card-hover p-5">
                <item.icon className="h-6 w-6 text-emerald-600" />
                <h3 className="mt-3 font-bold text-[#0b2545]">{t(item.k)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(item.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section-pad bg-[#0b2545]">
        <div className="container-x">
          <div className="text-center text-white">
            <span className="eyebrow !text-emerald-400">{t("reviews.eyebrow")}</span>
            <h2 className="mt-3 text-[clamp(1.85rem,4vw,2.8rem)] font-bold tracking-tight">{t("reviews.title")}</h2>
          </div>
          {reviews.length === 0 ? (
            <div className="mx-auto mt-9 max-w-2xl rounded-2xl border border-white/15 bg-white/5 p-8 text-center text-sm leading-relaxed text-slate-300">
              <Star className="mx-auto mb-3 h-7 w-7 text-emerald-400/70" />
              {t("reviews.empty")}
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.slice(0, 6).map((r) => (
                <div key={r.id} className="rounded-2xl bg-white p-6 shadow-lg">
                  <div className="flex gap-0.5 text-amber-400">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{r.body}”</p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div><p className="text-sm font-bold text-[#0b2545]">{r.name}</p><p className="text-xs text-slate-500">{r.service}</p></div>
                    <span className="chip chip-green"><Check className="h-3 w-3" /> {t("reviews.verified")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className="eyebrow">{t("faq.eyebrow")}</span>
            <h2 className="h-section mt-3">{t("faq.title")}</h2>
            <p className="mt-4 text-muted">{pick(lang, "এখনো প্রশ্ন আছে? হোয়াটসঅ্যাপে আমাদের জিজ্ঞেস করুন।", "Still have a question? Ask us on WhatsApp.")}</p>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-navy mt-6">{t("common.freeConsult")} <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="card overflow-hidden">
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-semibold sm:px-5 text-[#0b2545]">
                  {pick(lang, f.q.bn, f.q.en)}
                  <ChevronDown className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === i && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-muted">{pick(lang, f.a.bn, f.a.en)}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 pt-2">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b2545] to-[#115e59] px-5 py-10 sm:px-6 sm:py-12 text-center text-white md:px-12">
            <div className="hero-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <h2 className="text-2xl font-bold md:text-3xl">{t("cta.title")}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">{t("cta.desc")}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/order" className="btn btn-primary !px-6">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/contact" className="btn btn-light !px-6">{t("nav.contact")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
