import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { z } from "zod";

const settingsSchema = z.object({
  socialLinks: z.object({
    googleMaps: z.url({ protocol: /^https$/ }).or(z.literal("")).optional(),
    yandexMaps: z.url({ protocol: /^https$/ }).or(z.literal("")).optional(),
    twoGis: z.url({ protocol: /^https$/ }).or(z.literal("")).optional(),
  }).nullish(),
  companyName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  address: z.string().min(1),
  whatsapp: z.string().optional().nullable(),
  telegram: z.string().optional().nullable(),
  workSchedule: z.string().min(1),
  mapEmbedUrl: z.string().optional().nullable(),
  mapLatitude: z.number().optional().nullable(),
  mapLongitude: z.number().optional().nullable(),
});

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json();
    const { socialLinks, ...fields } = settingsSchema.parse(body);
    const existing = await prisma.siteSettings.findUnique({ where: { id: "default" } });
    const current = existing?.socialLinks;
    const data = {
      ...fields,
      ...(socialLinks && { socialLinks: {
        ...(current && typeof current === "object" && !Array.isArray(current) ? current : {}),
        ...socialLinks,
      } }),
    };
    const settings = await prisma.siteSettings.upsert({
      where: { id: "default" },
      create: { id: "default", ...data },
      update: data,
    });
    revalidatePath("/", "layout");
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
