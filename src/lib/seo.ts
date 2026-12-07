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
  title: "IT-аутсорсинг и обслуживание компьютеров в Алматы | ITSupport24",
  description:
    "IT-аутсорсинг для бизнеса и компьютерная помощь для дома в Алматы: обслуживание ПК, серверов и сетей, выезд специалиста, договор и гарантия. Более 10 лет опыта.",
  keywords: "IT-аутсорсинг Алматы, обслуживание компьютеров Алматы, IT поддержка Алматы",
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

interface BusinessSettings {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  workSchedule: string;
  mapLatitude: number | null;
  mapLongitude: number | null;
}

/** «Пн-Пт: 9:00 - 18:00» → schema.org openingHoursSpecification (если формат распознан). */
function parseWorkSchedule(schedule: string) {
  const days: Record<string, string> = {
    Пн: "Monday", Вт: "Tuesday", Ср: "Wednesday", Чт: "Thursday", Пт: "Friday", Сб: "Saturday", Вс: "Sunday",
  };
  const order = Object.keys(days);
  const m = schedule.match(/(Пн|Вт|Ср|Чт|Пт|Сб|Вс)\s*[-–]\s*(Пн|Вт|Ср|Чт|Пт|Сб|Вс)\s*:?\s*(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
  if (!m) return undefined;
  const from = order.indexOf(m[1]);
  const to = order.indexOf(m[2]);
  if (from > to) return undefined;
  const pad = (t: string) => t.padStart(5, "0");
  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: order.slice(from, to + 1).map((d) => days[d]),
      opens: pad(m[3]),
      closes: pad(m[4]),
    },
  ];
}

export function localBusinessSchema(settings: BusinessSettings) {
  const baseUrl = getBaseUrl();
  const street = settings.address.replace(/^\s*г\.?\s*Алматы,?\s*/i, "").trim();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#business`,
    name: settings.companyName,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/og-default.png`,
    description: defaults.description,
    telephone: `+${settings.phone.replace(/\D/g, "")}`,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: street || settings.address,
      addressLocality: "Алматы",
      addressCountry: "KZ",
    },
    ...(settings.mapLatitude != null && settings.mapLongitude != null
      ? { geo: { "@type": "GeoCoordinates", latitude: settings.mapLatitude, longitude: settings.mapLongitude } }
      : {}),
    openingHoursSpecification: parseWorkSchedule(settings.workSchedule),
    areaServed: { "@type": "City", name: "Алматы" },
    knowsLanguage: "ru",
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
    areaServed: { "@type": "City", name: "Алматы" },
    provider: { "@id": `${getBaseUrl()}/#business` },
  };
}
