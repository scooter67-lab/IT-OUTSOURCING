import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { z } from "zod";

const linkSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  url: z.string().url(),
  icon: z.string().default("link"),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const data = linkSchema.parse(body);
    const link = await prisma.usefulLink.update({ where: { id }, data });
    revalidatePath("/", "layout");
    return NextResponse.json(link);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.usefulLink.delete({ where: { id } });
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
