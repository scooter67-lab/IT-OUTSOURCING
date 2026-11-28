import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { reviewSchema } from "@/lib/validations";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const data = reviewSchema.parse(body);
    const review = await prisma.review.update({ where: { id }, data });
    revalidatePath("/", "layout");
    return NextResponse.json(review);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.review.delete({ where: { id } });
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
