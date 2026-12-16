"use client";

import Link from "next/link";
import { ArrowRight, Check, MessageSquare, Sparkles } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { CONTACT } from "@/lib/content";
import type { PriceRow } from "@/db/schema";

export default function PricingContent({ packages }: { packages: PriceRow[] }) {
  const { t, lang } = useI18n();
  const rows = [...packages].sort((a, b) => a.sortOrder - b.sortOrder);
  return (
    <>
      <section className="bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#124268] text-white">
        <div className="container-x py-14 text-center md:py-20">
          <span className="eyebrow !text-emerald-400">{t("pricing.eyebrow")}</span>
          <h1 className="mx-auto mt-4 max-w-3xl text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">{t("pricing.title")}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">{t("pricing.desc")}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {rows.map((p) => (
            <div key={p.id} className={`card relative flex flex-col p-7 ${p.featured ? "border-2 border-emerald-500 shadow-xl shadow-emerald-900/10" : ""}`}>
              {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-bold text-white">{t("pricing.popular")}</span>}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0b2545]">{pick(lang, p.titleBn, p.titleEn)}</h2>
                  <p className="mt-1 text-sm text-muted">{pick(lang, p.subtitleBn, p.subtitleEn)}</p>
                </div>
                {p.featured && <Sparkles className="h-5 w-5 text-emerald-500" />}
              </div>
              <div className="mt-6 border-y border-slate-100 py-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t("pricing.starting")}</p>
                <p className="mt-1 text-4xl font-extrabold tracking-tight text-[#0b2545]">৳{p.price.toLocaleString()}</p>
                <p className="mt-1 text-xs text-muted">{pick(lang, p.unitBn, p.unitEn)} · BDT</p>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {(lang === "bn" ? p.featuresBn : p.featuresEn).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100"><Check className="h-3 w-3 text-emerald-700" /></span>{f}</li>
                ))}
              </ul>
              <Link href="/order" className={`btn mt-8 w-full ${p.featured ? "btn-primary" : "btn-outline"}`}>{t("pricing.order")}</Link>
            </div>
          ))}
        </div>

        <div className="container-x mt-10">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 p-6 text-center sm:p-8 md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm"><MessageSquare className="h-5 w-5" /></span>
              <div>
                <h3 className="text-lg font-bold text-[#0b2545]">{t("pricing.custom")}</h3>
                <p className="mt-1 text-sm text-muted">{t("pricing.customDesc")}</p>
              </div>
            </div>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-primary shrink-0">{t("pricing.customBtn")} <ArrowRight className="h-4 w-4" /></a>
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">{pick(lang, "দাম প্রতি পৃষ্ঠা বা কাজের ধরন অনুযায়ী পরিবর্তিত হতে পারে। চূড়ান্ত দাম অর্ডার যাচাইয়ের পর নিশ্চিত করা হয়।", "Prices may vary by page count and task type. The final quote is confirmed after order review.")}</p>
        </div>
      </section>
    </>
  );
}
