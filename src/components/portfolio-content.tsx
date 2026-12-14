"use client";

import Link from "next/link";
import { ArrowRight, EyeOff, FileText, Image as ImageIcon, Table2 } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { SAMPLES } from "@/lib/content";

export default function PortfolioContent() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#124268] text-white">
        <div className="container-x py-14 md:py-20">
          <span className="eyebrow !text-emerald-400">{t("portfolio.eyebrow")}</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">{t("portfolio.title")}</h1>
          <p className="mt-5 max-w-2xl text-slate-300">{t("portfolio.desc")}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLES.map((s, i) => (
            <div key={i} className="card card-hover overflow-hidden">
              <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${s.tone} p-5`}>
                <div className="hero-grid absolute inset-0 opacity-30" />
                <div className="relative mx-auto h-full max-w-[230px] rounded-t-md bg-white/95 p-4 shadow-2xl">
                  <div className="mx-auto h-2 w-14 rounded bg-slate-300" />
                  <div className="mt-4 space-y-2.5 select-none">
                    {[100, 82, 90, 65, 95, 75, 88, 60, 92, 70].map((w, j) => (
                      <div key={j} className="doc-line" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <div className="mt-4 flex gap-1.5"><div className="h-10 flex-1 rounded bg-slate-100" /><div className="h-10 flex-1 rounded bg-slate-100" /></div>
                  <div className="absolute inset-0 backdrop-blur-[2.5px]" />
                </div>
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur"><EyeOff className="h-3 w-3" /> {t("portfolio.blurred")}</span>
                <span className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-lg bg-white/15 text-white backdrop-blur">{i % 3 === 0 ? <Table2 className="h-4 w-4" /> : i % 3 === 1 ? <ImageIcon className="h-4 w-4" /> : <FileText className="h-4 w-4" />}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="chip chip-blue">{s.tag}</span>
                  <span className="text-xs font-semibold text-slate-400">{t("portfolio.sample")} 0{i + 1}</span>
                </div>
                <h3 className="mt-3 font-bold leading-snug text-[#0b2545]">{pick(lang, s.title.bn, s.title.en)}</h3>
                <p className="mt-1 text-xs text-muted">{s.type}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="container-x mt-10">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-muted">
            {t("portfolio.note")}
            <div className="mt-4"><Link href="/order" className="btn btn-primary btn-sm">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
