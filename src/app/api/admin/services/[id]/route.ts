import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { serviceSchema } from "@/lib/validations";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const data = serviceSchema.parse(body);
    const service = await prisma.service.update({ where: { id }, data });
    revalidatePath("/", "layout");
    return NextResponse.json(service);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.service.delete({ where: { id } });
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
