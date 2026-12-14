import { cookies } from "next/headers";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { pricing, users, type User } from "@/db/schema";
import { ADMIN_DEMO, DEFAULT_PRICING } from "@/lib/content";

const COOKIE = "lekhlab_session";
const SECRET = process.env.SESSION_SECRET || "lekhlab-dev-session-secret-change-me";
const ADMIN_EMAIL = ADMIN_DEMO.email;
const ADMIN_PASSWORD = ADMIN_DEMO.password;

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const hash = scryptSync(password, salt, 64);
  const target = Buffer.from(key, "hex");
  return hash.length === target.length && timingSafeEqual(hash, target);
}

function sign(payload: string) {
  return createHmac("sha256", SECRET).update(payload).digest("hex");
}

export async function createSession(userId: number) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 30;
  const payload = `${userId}.${exp}`;
  const token = `${payload}.${sign(payload)}`;
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.VERCEL === "1",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function getSessionUser(): Promise<User | null> {
  try {
    const store = await cookies();
    const token = store.get(COOKIE)?.value;
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [id, exp, sig] = parts;
    if (Number(exp) < Date.now()) return null;
    const expected = sign(`${id}.${exp}`);
    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const found = await db.select().from(users).where(eq(users.id, Number(id))).limit(1);
    return found[0] ?? null;
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<User | null> {
  const user = await getSessionUser();
  return user?.role === "admin" ? user : null;
}

/** Creates the demo admin and default prices on a fresh database. Safe to call repeatedly. */
export async function ensureSeedData() {
  try {
    await db.insert(users).values({
      name: "LekhaLab Admin",
      email: ADMIN_EMAIL,
      passwordHash: hashPassword(ADMIN_PASSWORD),
      role: "admin",
    }).onConflictDoNothing();

    const existing = await db.select({ id: pricing.id }).from(pricing).limit(1);
    if (existing.length === 0) {
      await db.insert(pricing).values(DEFAULT_PRICING);
    }
  } catch {
    // Database may not be migrated yet — public pages still render with fallback data.
  }
}

export async function databaseReady() {
  try {
    await db.execute(sql`select 1`);
    return true;
  } catch {
    return false;
  }
}
