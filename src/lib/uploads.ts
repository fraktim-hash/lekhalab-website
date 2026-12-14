import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const ALLOWED = new Set(["sav", "xlsx", "xls", "csv", "pdf", "doc", "docx", "txt", "zip", "jpg", "jpeg", "png"]);
const MAX_SIZE = 10 * 1024 * 1024;

export type UploadResult = { originalName: string; storedName: string; mimeType: string; size: number };

export async function saveUploads(files: File[]): Promise<UploadResult[]> {
  if (files.length === 0) return [];
  await mkdir(UPLOAD_DIR, { recursive: true });
  const results: UploadResult[] = [];
  for (const file of files.slice(0, 8)) {
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED.has(ext) || file.size > MAX_SIZE) continue;
    const originalName = file.name.replace(/[^\w.\- ()[\]]/g, "_").slice(0, 160);
    const storedName = `${randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOAD_DIR, storedName), buffer);
    results.push({ originalName, storedName, mimeType: file.type || "application/octet-stream", size: file.size });
  }
  return results;
}

export async function readUpload(storedName: string) {
  if (!/^[0-9a-f-]{36}\.[a-z0-9]+$/.test(storedName)) throw new Error("Invalid file name");
  return readFile(path.join(UPLOAD_DIR, storedName));
}
