import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getBaseUrl } from "@/lib/utils";

export interface SeoData {
  title: string;
  description: string;
  keywords?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  canonicalUrl?: string | null;
  noIndex?: boolean;
  schemaJson?: unknown;
}

const defaults: SeoData = {
  title: "ITSupport24 — IT-аутсорсинг и обслуживание компьютеров",
  description:
    "Профессиональный IT-аутсорсинг для бизнеса. Обслуживание компьютеров, серверов, сетей. Более 10 лет опыта. Круглосуточный мониторинг.",
  keywords: "IT-аутсорсинг, обслуживание компьютеров, IT поддержка",
};

export async function getSeoForPath(path: string, fallback?: Partial<SeoData>): Promise<SeoData> {
  const base = { ...defaults, ...fallback, canonicalUrl: `${getBaseUrl()}${path}` };
  try {
    const seo = await prisma.seoMeta.findUnique({ where: { path } });
    if (!seo) return base;

    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      ogTitle: seo.ogTitle,
      ogDescription: seo.ogDescription,
      ogImage: seo.ogImage,
      canonicalUrl: seo.canonicalUrl ?? `${getBaseUrl()}${path}`,
      noIndex: seo.noIndex,
      schemaJson: seo.schemaJson,
    };
  } catch {
    return base;
  }
}

export function buildMetadata(seo: SeoData, path = "/"): Metadata {
  const baseUrl = getBaseUrl();
  const canonical = seo.canonicalUrl ?? `${baseUrl}${path}`;
  const ogImage = seo.ogImage ?? `${baseUrl}/og-default.png`;

  return {
    // бренд уже в заголовке — не добавляем «| ITSupport24» из шаблона ещё раз
    title: seo.title.includes("ITSupport24") ? { absolute: seo.title } : seo.title,
    description: seo.description,
    keywords: seo.keywords ?? undefined,
    alternates: { canonical },
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      url: canonical,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME ?? "ITSupport24",
      locale: "ru_RU",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      images: [ogImage],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ITSupport24",
    url: getBaseUrl(),
    logo: `${getBaseUrl()}/logo.png`,
    description: defaults.description,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "Russian",
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serviceSchema(service: {
  title: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${getBaseUrl()}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: "ITSupport24",
    },
  };
}
