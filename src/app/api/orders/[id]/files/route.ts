import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orderFiles, orders } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";
import { saveUploads } from "@/lib/uploads";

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
    const data = await request.formData();
    const file = data.get("file");
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    const saved = await saveUploads([file]);
    if (!saved.length) return NextResponse.json({ error: "Invalid file type or size" }, { status: 400 });
    const inserted = await db.insert(orderFiles).values({
      orderId: id,
      uploaderRole: user.role === "admin" ? "admin" : "user",
      ...saved[0],
    }).returning();
    return NextResponse.json({ file: inserted[0] }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
