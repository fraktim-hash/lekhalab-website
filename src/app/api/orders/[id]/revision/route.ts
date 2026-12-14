import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { messages, orders, revisions } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";
type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await params).id);
  try {
    const order = (await db.select().from(orders).where(eq(orders.id, id)).limit(1))[0];
    if (!order || order.userId !== user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const { note } = await request.json();
    const text = String(note || "").trim();
    if (text.length < 5) return NextResponse.json({ error: "Please describe the revision you need" }, { status: 400 });
    await db.insert(revisions).values({ orderId: id, note: text });
    await db.insert(messages).values({ orderId: id, senderRole: "user", body: `Revision request: ${text}` });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not submit revision" }, { status: 500 });
  }
}
