import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { messages, orders } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";
type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await params).id);
  try {
    const order = (await db.select().from(orders).where(eq(orders.id, id)).limit(1))[0];
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (user.role !== "admin" && order.userId !== user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const { text } = await request.json();
    const body = String(text || "").trim().slice(0, 2000);
    if (body.length < 2) return NextResponse.json({ error: "Message is too short" }, { status: 400 });
    const inserted = await db.insert(messages).values({ orderId: id, senderRole: user.role === "admin" ? "admin" : "user", body }).returning();
    return NextResponse.json({ message: inserted[0] }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not send message" }, { status: 500 });
  }
}
