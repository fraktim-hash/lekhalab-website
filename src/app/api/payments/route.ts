import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, payments } from "@/db/schema";
import { getSessionUser, requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const METHODS = ["bKash", "Nagad", "Rocket", "Bank Transfer"];

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ payments: [] });
  try {
    const rows = await db.select().from(payments).orderBy(desc(payments.createdAt)).limit(200);
    return NextResponse.json({ payments: rows });
  } catch {
    return NextResponse.json({ payments: [] });
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const orderId = Number(body.orderId);
    const method = String(body.method || "");
    const trxId = String(body.trxId || "").trim();
    const amount = Number(body.amount);
    if (!METHODS.includes(method) || trxId.length < 4 || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: "Invalid payment details" }, { status: 400 });
    }
    const order = (await db.select().from(orders).where(eq(orders.id, orderId)).limit(1))[0];
    if (!order || (user.role !== "admin" && order.userId !== user.id)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const inserted = await db.insert(payments).values({
      orderId, method, trxId: trxId.slice(0, 100), amount: Math.floor(amount), note: String(body.note || "").slice(0, 500),
      status: "pending",
    }).returning();
    await db.update(orders).set({ paymentStatus: "pending", updatedAt: new Date() }).where(eq(orders.id, orderId));
    return NextResponse.json({ payment: inserted[0] }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not submit payment" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = String(body.status || "");
    if (!["pending", "paid", "refunded", "rejected"].includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    const updated = await db.update(payments).set({ status }).where(eq(payments.id, id)).returning();
    if (!updated.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (status === "paid") {
      await db.update(orders).set({ paymentStatus: "paid", updatedAt: new Date() }).where(eq(orders.id, updated[0].orderId));
    }
    return NextResponse.json({ payment: updated[0] });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
