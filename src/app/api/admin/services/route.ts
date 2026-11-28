import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { DEFAULT_SERVICES } from "@/lib/default-data";
import { ensureDefaultServices } from "@/lib/ensure-defaults";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { serviceSchema } from "@/lib/validations";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    await ensureDefaultServices();
    const services = await prisma.service.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json(services);
  } catch {
    return NextResponse.json([...DEFAULT_SERVICES]);
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = serviceSchema.parse(body);
    const service = await prisma.service.create({ data });
    revalidatePath("/", "layout");
    return NextResponse.json(service, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
