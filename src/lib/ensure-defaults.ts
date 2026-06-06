import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_PROGRAMS,
  DEFAULT_SERVICES,
  DEFAULT_USEFUL_LINKS,
} from "@/lib/default-data";
import { prisma } from "@/lib/prisma";

function withoutSeedMeta<T extends Record<string, unknown>>(item: T) {
  const { id, createdAt, updatedAt, ...data } = item;
  void id;
  void createdAt;
  void updatedAt;
  return data;
}

export async function ensureDefaultServices() {
  const count = await prisma.service.count();
  if (count > 0) return;

  for (const service of DEFAULT_SERVICES) {
    const data = withoutSeedMeta(service);
    await prisma.service.upsert({
      where: { slug: data.slug },
      create: {
        slug: data.slug,
        title: data.title,
        shortDesc: data.shortDesc,
        description: data.description,
        benefits: [...data.benefits],
        price: data.price,
        icon: data.icon,
        order: data.order,
        isActive: data.isActive,
      },
      update: {
        title: data.title,
        shortDesc: data.shortDesc,
        description: data.description,
        benefits: [...data.benefits],
        price: data.price,
        icon: data.icon,
        order: data.order,
        isActive: data.isActive,
      },
    });
  }
}

export async function ensureDefaultPrograms() {
  const count = await prisma.program.count();
  if (count > 0) return;

  for (const program of DEFAULT_PROGRAMS) {
    await prisma.program.create({ data: withoutSeedMeta(program) });
  }
}

export async function ensureDefaultUsefulLinks() {
  const count = await prisma.usefulLink.count();
  if (count > 0) return;

  for (const link of DEFAULT_USEFUL_LINKS) {
    await prisma.usefulLink.create({ data: withoutSeedMeta(link) });
  }
}

export async function ensureDefaultAboutContent() {
  try {
    const existing = await prisma.pageContent.findUnique({ where: { pageKey: "ABOUT" } });
    if (existing) return;

    await prisma.pageContent.create({
      data: {
        pageKey: "ABOUT",
        content: DEFAULT_ABOUT_CONTENT,
      },
    });
  } catch {
    // DB unavailable — public page uses fallback content
  }
}
