import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";
import { DEFAULT_ABOUT_CONTENT } from "@/lib/default-data";
import { ensureDefaultAboutContent } from "@/lib/ensure-defaults";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { z } from "zod";

const pageSchema = z.object({
  pageKey: z.enum(["HOME", "ABOUT", "CONTACTS"]),
  content: z.record(z.string(), z.unknown()),
});

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    await ensureDefaultAboutContent();
    const pages = await prisma.pageContent.findMany();
    return NextResponse.json(pages);
  } catch {
    return NextResponse.json([
      { pageKey: "HOME", content: {} },
      { pageKey: "ABOUT", content: DEFAULT_ABOUT_CONTENT },
      { pageKey: "CONTACTS", content: {} },
    ]);
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = pageSchema.parse(body);
    const content = data.content as Prisma.InputJsonValue;
    const page = await prisma.pageContent.upsert({
      where: { pageKey: data.pageKey },
      create: { pageKey: data.pageKey, content },
      update: { content },
    });
    revalidatePath("/", "layout");
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
