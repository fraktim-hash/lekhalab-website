"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, BookOpenCheck, Check, FileText, Network } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { CONTACT, SERVICES } from "@/lib/content";

const iconMap = { file: FileText, chart: BarChart3, network: Network, book: BookOpenCheck };

export default function ServicesContent() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#124268] text-white">
        <div className="container-x py-14 md:py-20">
          <span className="eyebrow !text-emerald-400">{t("services.eyebrow")}</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">{t("services.title")}</h1>
          <p className="mt-5 max-w-2xl text-slate-300">{t("services.desc")}</p>
          <Link href="/order" className="btn btn-primary mt-8">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <div className="container-x py-12 md:py-16">
        {SERVICES.map((s, idx) => {
          const Icon = iconMap[s.icon];
          return (
            <section key={s.slug} id={s.slug} className="mb-10 scroll-mt-24 last:mb-0 md:mb-14">
              <div className={`card overflow-hidden lg:grid lg:grid-cols-[.9fr_1.1fr] ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative overflow-hidden bg-gradient-to-br from-[#0b2545] to-[#115e59] p-6 text-white sm:p-8 md:p-10">
                  <div className="hero-grid absolute inset-0 opacity-40" />
                  <div className="relative">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20"><Icon className="h-7 w-7 text-emerald-300" /></span>
                    <h2 className="mt-6 text-2xl font-bold leading-snug">{pick(lang, s.title.bn, s.title.en)}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">{pick(lang, s.short.bn, s.short.en)}</p>
                    <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">{pick(lang, "আপনি পাবেন", "What you get")}</p>
                      <ul className="mt-3 space-y-2">
                        {s.deliverables[lang].map((d) => (
                          <li key={d} className="flex items-start gap-2 text-sm text-slate-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="p-6 sm:p-8 md:p-10">
                  <h3 className="text-base font-bold text-[#0b2545]">{pick(lang, "এই সার্ভিসে যা যা করা হয়", "What's included")}</h3>
                  <ul className="mt-5 space-y-3">
                    {s.details[lang].map((d) => (
                      <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="h-3 w-3" /></span>{d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/order?service=${s.slug}`} className="btn btn-primary btn-sm">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
                    <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(pick(lang, `আমি ${s.title.bn} সার্ভিস সম্পর্কে জানতে চাই।`, `I'd like to know more about ${s.title.en}.`))}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">{t("common.freeConsult")}</a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <div className="mt-10 rounded-2xl bg-slate-50 p-6 text-center sm:p-8 md:mt-14">
          <h3 className="text-xl font-bold text-[#0b2545]">{t("pricing.custom")}</h3>
          <p className="mt-2 text-sm text-muted">{t("pricing.customDesc")}</p>
          <Link href="/contact" className="btn btn-navy mt-5">{t("pricing.customBtn")} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </>
  );
}
