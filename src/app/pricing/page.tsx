import type { Metadata } from "next";
import PricingContent from "@/components/pricing-content";
import { db } from "@/db";
import { pricing } from "@/db/schema";
import { asc } from "drizzle-orm";
import { ensureSeedData } from "@/lib/auth";
import { DEFAULT_PRICING } from "@/lib/content";
import type { PriceRow } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing — Assignment & Data Analysis Service",
  description: "Affordable assignment writing, SPSS and SmartPLS analysis packages in Bangladesh. Basic, Standard, Premium and custom quotes.",
};

export default async function PricingPage() {
  await ensureSeedData();
  let rows: PriceRow[] = DEFAULT_PRICING.map((p, i) => ({ ...p, id: i + 1 }));
  try {
    const fetched = await db.select().from(pricing).orderBy(asc(pricing.sortOrder));
    if (fetched.length) rows = fetched;
  } catch { /* fallback */ }
  return <PricingContent packages={rows} />;
}
