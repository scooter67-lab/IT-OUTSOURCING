import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { DEFAULT_USEFUL_LINKS } from "@/lib/default-data";
import { ensureDefaultUsefulLinks } from "@/lib/ensure-defaults";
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

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    await ensureDefaultUsefulLinks();
    const links = await prisma.usefulLink.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json(links);
  } catch {
    return NextResponse.json([...DEFAULT_USEFUL_LINKS]);
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = linkSchema.parse(body);
    const link = await prisma.usefulLink.create({ data });
    revalidatePath("/", "layout");
    return NextResponse.json(link, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
