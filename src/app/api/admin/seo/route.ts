import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { seoPages } from "@/lib/seo";
import { seoSchema } from "@/lib/validations";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const seo = await seoPages();
  return NextResponse.json(seo);
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const data = seoSchema.parse(body);
    const page = (await seoPages()).find((p) => p.path === data.path);
    if (!page) return NextResponse.json({ error: "Страница недоступна" }, { status: 404 });
    const values = { ...data, serviceId: page.serviceId };
    const seo = await prisma.seoMeta.upsert({
      where: page.id === data.path ? { path: data.path } : { id: page.id },
      create: values,
      update: values,
    });
    revalidatePath("/sitemap.xml");
    revalidatePath("/", "layout");
    return NextResponse.json(seo);
  } catch {
    return NextResponse.json({ error: "Проверьте длину заголовка и описания, а также формат ссылок" }, { status: 400 });
  }
}
