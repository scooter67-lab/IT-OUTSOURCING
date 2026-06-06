import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "team");
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export function isTeamUploadUrl(url: string | null | undefined): url is string {
  return !!url && url.startsWith("/uploads/team/");
}

export async function deleteTeamPhoto(url: string) {
  if (!isTeamUploadUrl(url)) return;

  const filePath = path.join(process.cwd(), "public", url.slice(1));
  try {
    await unlink(filePath);
  } catch {
    // file may already be missing
  }
}

export async function saveTeamPhoto(file: File, baseName: string): Promise<string> {
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error("Допускаются только JPG, PNG и WebP");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Размер файла не должен превышать 5 МБ");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });

  const safeName = baseName.replace(/[^a-zA-Z0-9а-яА-Я_-]/g, "_").slice(0, 50) || "member";
  const fileName = `${safeName}-${Date.now()}${ext}`;
  const filePath = path.join(UPLOAD_DIR, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer);

  return `/uploads/team/${fileName}`;
}
