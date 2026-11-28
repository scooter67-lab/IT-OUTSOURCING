import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { seoSchema } from "@/lib/validations";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const seo = await prisma.seoMeta.findMany({ orderBy: { path: "asc" } });
  return NextResponse.json(seo);
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = seoSchema.parse(body);
    const seo = await prisma.seoMeta.upsert({
      where: { path: data.path },
      create: data,
      update: data,
    });
    revalidatePath("/", "layout");
    return NextResponse.json(seo);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
