import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_PROGRAMS,
  DEFAULT_SERVICES,
  DEFAULT_USEFUL_LINKS,
} from "@/lib/default-data";

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
    return (
      settings ?? {
        id: "default",
        companyName: "IT-Outsourcing",
        phone: "+7 (700) 494-41-23",
        email: "info@it-outsourcing.ru",
        address: "г. Москва, ул. Примерная, д. 1",
        whatsapp: "+77004944123",
        telegram: "@itoutsourcing",
        workSchedule: "Пн-Пт: 9:00 - 18:00",
        mapEmbedUrl: null,
        mapLatitude: 55.7558,
        mapLongitude: 37.6173,
        socialLinks: null,
        updatedAt: new Date(),
      }
    );
  } catch {
    return {
      id: "default",
      companyName: "IT-Outsourcing",
      phone: "+7 (700) 494-41-23",
      email: "info@it-outsourcing.ru",
      address: "г. Москва, ул. Примерная, д. 1",
      whatsapp: "+77004944123",
      telegram: "@itoutsourcing",
      workSchedule: "Пн-Пт: 9:00 - 18:00",
      mapEmbedUrl: null,
      mapLatitude: 55.7558,
      mapLongitude: 37.6173,
      socialLinks: null,
      updatedAt: new Date(),
    };
  }
}

export async function getActiveServices() {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });
    return services.length > 0 ? services : [...DEFAULT_SERVICES];
  } catch {
    return [...DEFAULT_SERVICES];
  }
}

export async function getServiceBySlug(slug: string) {
  try {
    const service = await prisma.service.findUnique({
      where: { slug, isActive: true },
      include: { seo: true },
    });
    if (service) return service;
  } catch {
    // fallback below
  }

  const fallback = DEFAULT_SERVICES.find((s) => s.slug === slug);
  return fallback ? { ...fallback, seo: null } : null;
}

export async function getApprovedReviews(limit?: number) {
  try {
    return await prisma.review.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  } catch {
    return [];
  }
}

export async function getPrograms() {
  try {
    const programs = await prisma.program.findMany({
      where: { isActive: true },
      orderBy: [{ category: "asc" }, { order: "asc" }],
    });
    return programs.length > 0 ? programs : [...DEFAULT_PROGRAMS];
  } catch {
    return [...DEFAULT_PROGRAMS];
  }
}

export async function getUsefulLinks() {
  try {
    const links = await prisma.usefulLink.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });
    return links.length > 0 ? links : [...DEFAULT_USEFUL_LINKS];
  } catch {
    return [...DEFAULT_USEFUL_LINKS];
  }
}

export async function getPageContent(pageKey: "HOME" | "ABOUT" | "CONTACTS") {
  try {
    const page = await prisma.pageContent.findUnique({ where: { pageKey } });
    return page?.content ?? null;
  } catch {
    return null;
  }
}

export async function getAboutContent() {
  try {
    const page = await prisma.pageContent.findUnique({ where: { pageKey: "ABOUT" } });
    const content = (page?.content ?? {}) as Partial<typeof DEFAULT_ABOUT_CONTENT>;

    return {
      history: content.history ?? DEFAULT_ABOUT_CONTENT.history,
      mission: content.mission ?? DEFAULT_ABOUT_CONTENT.mission,
      trust: content.trust ?? DEFAULT_ABOUT_CONTENT.trust,
      stats: content.stats?.length ? content.stats : DEFAULT_ABOUT_CONTENT.stats,
      team: content.team?.length ? content.team : DEFAULT_ABOUT_CONTENT.team,
    };
  } catch {
    return DEFAULT_ABOUT_CONTENT;
  }
}

export async function trackVisit(path: string, headers: Headers, ip?: string) {
  try {
    const userAgent = headers.get("user-agent") ?? undefined;
    const referer = headers.get("referer") ?? undefined;
    const ipHash =
      ip && ip !== "unknown"
        ? createHash("sha256")
            .update(`${ip}:${process.env.AUTH_SECRET ?? "visit-salt"}`)
            .digest("hex")
            .slice(0, 16)
        : undefined;

    await prisma.visit.create({
      data: { path, userAgent, referer, ipHash },
    });
  } catch {
    // silently fail
  }
}
