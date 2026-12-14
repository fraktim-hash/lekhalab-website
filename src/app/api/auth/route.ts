import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { clearSession, createSession, ensureSeedData, hashPassword, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await ensureSeedData();
    const { action, name, email, password, phone } = await request.json();
    const cleanEmail = String(email || "").trim().toLowerCase();

    if (action === "login") {
      const found = await db.select().from(users).where(eq(users.email, cleanEmail)).limit(1);
      if (!found[0] || !verifyPassword(String(password || ""), found[0].passwordHash)) {
        return NextResponse.json({ error: "Incorrect email or password" }, { status: 401 });
      }
      await claimGuestOrders(found[0].id, cleanEmail);
      await createSession(found[0].id);
      return NextResponse.json({ user: { id: found[0].id, name: found[0].name, email: found[0].email, role: found[0].role } });
    }

    if (action === "register") {
      if (String(name || "").trim().length < 2) return NextResponse.json({ error: "Name must be at least 2 characters" }, { status: 400 });
      if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
      if (String(password || "").length < 6) return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
      const exists = await db.select({ id: users.id }).from(users).where(eq(users.email, cleanEmail)).limit(1);
      if (exists.length) return NextResponse.json({ error: "An account already exists with this email" }, { status: 409 });
      const inserted = await db.insert(users).values({
        name: String(name).trim(), email: cleanEmail, passwordHash: hashPassword(String(password)), phone: String(phone || ""), role: "user",
      }).returning();
      await claimGuestOrders(inserted[0].id, cleanEmail);
      await createSession(inserted[0].id);
      return NextResponse.json({ user: { id: inserted[0].id, name: inserted[0].name, email: inserted[0].email, role: inserted[0].role } });
    }

    if (action === "logout") {
      await clearSession();
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

async function claimGuestOrders(userId: number, email: string) {
  await db.update(orders).set({ userId }).where(sql`${orders.userId} = 0 and lower(${orders.email}) = ${email}`);
}
