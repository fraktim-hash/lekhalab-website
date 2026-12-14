import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, reviews, users } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select({
      id: reviews.id, rating: reviews.rating, body: reviews.body, createdAt: reviews.createdAt,
      name: users.name, service: orders.service,
    }).from(reviews)
      .innerJoin(orders, eq(reviews.orderId, orders.id))
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.visible, true))
      .orderBy(desc(reviews.createdAt))
      .limit(20);
    return NextResponse.json({ reviews: rows });
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { orderId, rating, body } = await request.json();
    const id = Number(orderId);
    const score = Number(rating);
    const text = String(body || "").trim();
    if (!Number.isInteger(score) || score < 1 || score > 5 || text.length < 10) {
      return NextResponse.json({ error: "Please provide a rating and a review of at least 10 characters" }, { status: 400 });
    }
    const order = (await db.select().from(orders).where(eq(orders.id, id)).limit(1))[0];
    if (!order || order.userId !== user.id) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    if (!["delivered", "completed"].includes(order.status)) return NextResponse.json({ error: "Reviews can only be left after delivery" }, { status: 400 });
    const existing = await db.select({ id: reviews.id }).from(reviews).where(eq(reviews.orderId, id)).limit(1);
    if (existing.length) return NextResponse.json({ error: "You already reviewed this order" }, { status: 400 });
    await db.insert(reviews).values({ orderId: id, userId: user.id, rating: score, body: text.slice(0, 1000) });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not submit review" }, { status: 500 });
  }
}
