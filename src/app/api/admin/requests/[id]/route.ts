import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { z } from "zod";

const updateSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "COMPLETED"]),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const data = updateSchema.parse(body);
    const req = await prisma.request.update({ where: { id }, data });
    return NextResponse.json(req);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.request.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
