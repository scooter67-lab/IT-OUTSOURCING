import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { serviceSchema } from "@/lib/validations";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const services = await prisma.service.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(services);
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = serviceSchema.parse(body);
    const service = await prisma.$transaction(async (tx) => {
      if (await tx.service.findFirst({ where: { previousSlugs: { has: data.slug } } })) {
        throw new Error("Reserved slug");
      }
      return tx.service.create({ data });
    }, { isolationLevel: "Serializable" });
    revalidatePath("/", "layout");
    revalidatePath("/sitemap.xml");
    return NextResponse.json(service, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
