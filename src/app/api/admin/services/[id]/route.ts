import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { getBaseUrl } from "@/lib/utils";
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
    const service = await prisma.$transaction(async (tx) => {
      const old = await tx.service.findUniqueOrThrow({ where: { id } });
      if (old.slug === data.slug) return tx.service.update({ where: { id }, data });
      const reserved = await tx.service.findFirst({ where: { previousSlugs: { has: data.slug } } });
      if (reserved && reserved.id !== id) throw new Error("Reserved slug");

      const path = `/services/${old.slug}`;
      const meta = await tx.seoMeta.findFirst({ where: { OR: [{ serviceId: id }, { path }] } });
      if (meta) {
        await tx.seoMeta.update({
          where: { id: meta.id },
          data: {
            path: `/services/${data.slug}`,
            serviceId: id,
            canonicalUrl: meta.canonicalUrl === getBaseUrl() + path ? null : meta.canonicalUrl,
          },
        });
      }
      const previousSlugs = [...old.previousSlugs.filter((s) => s !== data.slug), old.slug];
      return tx.service.update({ where: { id }, data: { ...data, previousSlugs } });
    }, { isolationLevel: "Serializable" });
    revalidatePath("/sitemap.xml");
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
  await prisma.$transaction(async (tx) => {
    const service = await tx.service.delete({ where: { id } });
    await tx.seoMeta.deleteMany({ where: { path: `/services/${service.slug}`, serviceId: null } });
  });
  revalidatePath("/sitemap.xml");
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
