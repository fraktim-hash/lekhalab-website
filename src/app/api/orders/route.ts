import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { randomBytes } from "node:crypto";
import { db } from "@/db";
import { messages, orderFiles, orders } from "@/db/schema";
import { ensureSeedData, getSessionUser } from "@/lib/auth";
import { saveUploads } from "@/lib/uploads";
import { SERVICE_OPTIONS } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ orders: [] });
  try {
    const rows = user.role === "admin"
      ? await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(200)
      : await db.select().from(orders).where(eq(orders.userId, user.id)).orderBy(desc(orders.createdAt));
    return NextResponse.json({ orders: rows });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}

export async function POST(request: Request) {
  try {
    await ensureSeedData();
    const body = await request.formData();
    const get = (k: string) => String(body.get(k) || "").trim();
    const name = get("name"), email = get("email").toLowerCase(), phone = get("phone");
    const service = get("service"), topic = get("topic"), deadline = get("deadline");
    const quantity = get("quantity"), instructions = get("instructions");

    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 7 || !topic || !deadline) {
      return NextResponse.json({ error: "Please fill in all required fields" }, { status: 400 });
    }
    if (!SERVICE_OPTIONS.some((s) => s.value === service)) {
      return NextResponse.json({ error: "Invalid service" }, { status: 400 });
    }
    if (Number.isNaN(Date.parse(deadline))) {
      return NextResponse.json({ error: "Invalid deadline" }, { status: 400 });
    }

    const user = await getSessionUser();
    const code = `LL-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const inserted = await db.insert(orders).values({
      orderCode: code,
      userId: user?.id ?? 0,
      name: name,
      email,
      phone,
      service,
      topic,
      deadline,
      quantity,
      instructions,
      status: "pending",
      paymentStatus: "unpaid",
    }).returning();
    const order = inserted[0];

    const files = body.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    const saved = await saveUploads(files);
    if (saved.length) {
      await db.insert(orderFiles).values(saved.map((f) => ({
        orderId: order.id, uploaderRole: "user", originalName: f.originalName, storedName: f.storedName, mimeType: f.mimeType, size: f.size,
      })));
    }

    await db.insert(messages).values({
      orderId: order.id,
      senderRole: "system",
      body: `Order ${code} received. Our team will review your requirements and get back to you shortly. / অর্ডার ${code} প্রাপ্ত। আমাদের দল শীঘ্রই যোগাযোগ করবে।`,
    });

    return NextResponse.json({ order: { id: order.id, orderCode: order.orderCode } }, { status: 201 });
  } catch (err) {
    console.error("Order creation failed", err);
    return NextResponse.json({ error: "Could not submit your order. Please try again." }, { status: 500 });
  }
}
