import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/api-auth";
import { deleteProgramFile } from "@/lib/program-files";
import { prisma } from "@/lib/prisma";
import { programSchema } from "@/lib/validations";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const data = programSchema.parse(body);
    const program = await prisma.program.update({ where: { id }, data });
    revalidatePath("/", "layout");
    return NextResponse.json(program);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;

  const program = await prisma.program.findUnique({ where: { id } });
  if (program?.downloadUrl) {
    await deleteProgramFile(program.downloadUrl);
  }

  await prisma.program.delete({ where: { id } });
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
