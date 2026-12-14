import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orderFiles, orders } from "@/db/schema";
import { getSessionUser } from "@/lib/auth";
import { readUpload } from "@/lib/uploads";

export const runtime = "nodejs";
type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid file" }, { status: 400 });
  try {
    const file = (await db.select().from(orderFiles).where(eq(orderFiles.id, id)).limit(1))[0];
    if (!file) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const order = (await db.select().from(orders).where(eq(orders.id, file.orderId)).limit(1))[0];
    if (!order || (user.role !== "admin" && order.userId !== user.id)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const bytes = await readUpload(file.storedName);
    const safeName = file.originalName.replace(/["\r\n]/g, "_");
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": file.mimeType,
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "File unavailable" }, { status: 500 });
  }
}
