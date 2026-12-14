import { NextResponse } from "next/server";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { messages, orderFiles, orders, payments, revisions, users } from "@/db/schema";
import { getSessionUser, requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid order" }, { status: 400 });
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const order = (await db.select().from(orders).where(eq(orders.id, id)).limit(1))[0];
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (user.role !== "admin" && order.userId !== user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const [files, thread, revisionRows, paymentRows, client] = await Promise.all([
      db.select().from(orderFiles).where(eq(orderFiles.orderId, id)).orderBy(desc(orderFiles.createdAt)),
      db.select().from(messages).where(eq(messages.orderId, id)).orderBy(asc(messages.createdAt)),
      db.select().from(revisions).where(eq(revisions.orderId, id)).orderBy(desc(revisions.createdAt)),
      db.select().from(payments).where(eq(payments.orderId, id)).orderBy(desc(payments.createdAt)),
      order.userId ? db.select({ name: users.name, email: users.email }).from(users).where(eq(users.id, order.userId)).limit(1) : Promise.resolve([]),
    ]);
    return NextResponse.json({ order, files, messages: thread, revisions: revisionRows, payments: paymentRows, client: client[0] ?? null });
  } catch {
    return NextResponse.json({ error: "Could not load order" }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = Number((await params).id);
  try {
    const body = await request.json();
    const patch: Record<string, string | number | Date> = { updatedAt: new Date() };
    if (typeof body.status === "string" && ["pending", "in_progress", "delivered", "completed"].includes(body.status)) patch.status = body.status;
    if (typeof body.paymentStatus === "string" && ["unpaid", "pending", "paid", "refunded"].includes(body.paymentStatus)) patch.paymentStatus = body.paymentStatus;
    if (body.quotedPrice !== undefined && Number.isFinite(Number(body.quotedPrice))) patch.quotedPrice = Math.max(0, Math.floor(Number(body.quotedPrice)));
    const updated = await db.update(orders).set(patch).where(eq(orders.id, id)).returning();
    if (!updated.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (patch.status === "delivered") {
      await db.insert(messages).values({ orderId: id, senderRole: "system", body: "Your deliverable is ready. Please download it from the Files section. / আপনার কাজ সম্পন্ন, ফাইল ডাউনলোড করুন।" });
    }
    return NextResponse.json({ order: updated[0] });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
