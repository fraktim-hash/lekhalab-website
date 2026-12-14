import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { pricing } from "@/db/schema";
import { ensureSeedData, requireAdmin } from "@/lib/auth";
import { DEFAULT_PRICING } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeedData();
  try {
    const rows = await db.select().from(pricing).orderBy(asc(pricing.sortOrder));
    return NextResponse.json({ packages: rows.length ? rows : DEFAULT_PRICING });
  } catch {
    return NextResponse.json({ packages: DEFAULT_PRICING });
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const body = await request.json();
    const rows = Array.isArray(body.packages) ? body.packages : [];
    for (const row of rows) {
      if (!Number.isInteger(Number(row.id))) continue;
      await db.update(pricing).set({
        price: Math.max(0, Math.floor(Number(row.price) || 0)),
        titleBn: String(row.titleBn || "").slice(0, 100),
        titleEn: String(row.titleEn || "").slice(0, 100),
        subtitleBn: String(row.subtitleBn || "").slice(0, 200),
        subtitleEn: String(row.subtitleEn || "").slice(0, 200),
        unitBn: String(row.unitBn || "").slice(0, 100),
        unitEn: String(row.unitEn || "").slice(0, 100),
        featured: Boolean(row.featured),
      }).where(eq(pricing.id, Number(row.id)));
    }
    const updated = await db.select().from(pricing).orderBy(asc(pricing.sortOrder));
    return NextResponse.json({ packages: updated });
  } catch {
    return NextResponse.json({ error: "Could not save pricing" }, { status: 500 });
  }
}
