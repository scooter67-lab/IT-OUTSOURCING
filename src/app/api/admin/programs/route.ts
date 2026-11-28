import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { DEFAULT_PROGRAMS } from "@/lib/default-data";
import { ensureDefaultPrograms } from "@/lib/ensure-defaults";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { programSchema } from "@/lib/validations";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    await ensureDefaultPrograms();
    const programs = await prisma.program.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] });
    return NextResponse.json(programs);
  } catch {
    return NextResponse.json([...DEFAULT_PROGRAMS]);
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = programSchema.parse(body);
    const program = await prisma.program.create({ data });
    revalidatePath("/", "layout");
    return NextResponse.json(program, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
