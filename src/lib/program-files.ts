import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "programs");
const MAX_FILE_SIZE = 200 * 1024 * 1024;

export function isProgramUploadUrl(url: string | null | undefined): url is string {
  return !!url && url.startsWith("/uploads/programs/");
}

export async function deleteProgramFile(url: string) {
  if (!isProgramUploadUrl(url)) return;

  const filePath = path.join(process.cwd(), "public", url.slice(1));
  try {
    await unlink(filePath);
  } catch {
    // file may already be missing
  }
}

export async function saveProgramFile(file: File, baseName: string): Promise<string> {
  const ext = path.extname(file.name).toLowerCase();
  if (ext !== ".exe") {
    throw new Error("Допускаются только файлы .exe");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Размер файла не должен превышать 200 МБ");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });

  const safeName = baseName.replace(/[^a-zA-Z0-9а-яА-Я_-]/g, "_").slice(0, 50) || "program";
  const fileName = `${safeName}-${Date.now()}.exe`;
  const filePath = path.join(UPLOAD_DIR, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer);

  return `/uploads/programs/${fileName}`;
}
