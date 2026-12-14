"use client";

import { Suspense } from "react";
import OrderForm from "@/components/order-form";
import { useI18n } from "@/lib/i18n";

export default function OrderPage() {
  const { t } = useI18n();
  return (
    <section className="section-pad bg-slate-50/70">
      <div className="container-x">
        <div className="mb-9">
          <span className="eyebrow">{t("order.eyebrow")}</span>
          <h1 className="mt-3 text-[clamp(1.9rem,4.5vw,2.8rem)] font-extrabold text-[#0b2545]">{t("order.title")}</h1>
          <p className="mt-3 max-w-2xl text-muted">{t("order.desc")}</p>
        </div>
        <Suspense fallback={<p className="text-sm text-muted">{t("common.loading")}</p>}>
          <OrderForm />
        </Suspense>
      </div>
    </section>
  );
}
