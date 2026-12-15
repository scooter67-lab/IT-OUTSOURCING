import { companyProfiles } from "@/lib/profiles";
import { cache } from "react";
import { getActiveServices } from "@/lib/data";
import { serviceDefaults } from "@/lib/service-guide";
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

const pages: Record<string, SeoData> = {
  "/": defaults,
  "/about": { title: "О компании ITSupport24 в Алматы", description: "Как устроена работа ITSupport24 в Алматы. Поддержка бизнеса и частных клиентов, сопровождение инфраструктуры и организация выездов." },
  "/services": { title: "IT-услуги в Алматы для бизнеса и дома", description: "Подберите IT-услугу в Алматы. Обслуживание офисов, серверов и сетей, помощь с компьютером, настройка Wi-Fi и видеонаблюдения." },
  "/buyback": { title: "Выкуп б/у компьютерной техники в Алматы", description: "Оценим и выкупим б/у ноутбуки, компьютеры, мониторы, серверы и оргтехнику. Бесплатная оценка, оплата в день сделки, вывоз по Алматы.", keywords: "выкуп ноутбуков, выкуп компьютеров, скупка б/у техники, выкуп серверов, Алматы" },
  "/programs": { title: "Программы для диагностики и удалённой помощи", description: "Выберите утилиты для проверки компьютера, диагностики сети и удалённой помощи. Инструкции по выбору и ссылки на загрузку." },
  "/reviews": { title: "Отзывы клиентов об ITSupport24 — IT-поддержка в Алматы", description: "Отзывы компаний и частных клиентов о работе ITSupport24: IT-аутсорсинг, обслуживание компьютеров и серверов в Алматы. Оставьте свой отзыв о нашей работе." },
  "/contacts": { title: "Контакты ITSupport24 в Алматы", description: "Как связаться с ITSupport24 в Алматы. Телефон, мессенджеры, адрес, карта, часы работы и форма для обращения к специалисту." },
  "/privacy": { title: "Политика конфиденциальности", description: "Условия сбора и обработки персональных данных пользователей сайта ITSupport24." },
  "/terms": { title: "Пользовательское соглашение", description: "Правила использования сайта ITSupport24 и условия обращения за услугами." },
};

export const seoPages = cache(async () => {
  const [services, records] = await Promise.all([getActiveServices(), prisma.seoMeta.findMany()]);
  const entries: { path: string; serviceId: string | null; fallback: SeoData; modified?: Date }[] =
    Object.entries(pages).map(([path, fallback]) => ({ path, fallback, serviceId: null }));
  for (const service of services) {
    entries.push({
      path: `/services/${service.slug}`,
      serviceId: service.id,
      fallback: serviceDefaults(service),
      modified: service.updatedAt,
    });
  }
  return entries.map(({ path, serviceId, fallback, modified }) => {
    const saved = (serviceId ? records.find((r) => r.serviceId === serviceId) : null)
      ?? records.find((r) => !r.serviceId && r.path === path);
    const seo: SeoData = saved ?? fallback;
    const canonical = seo.canonicalUrl?.trim();
    const canonicalUrl = canonical && URL.canParse(canonical, getBaseUrl())
      ? new URL(canonical, getBaseUrl())
      : null;
    return {
      ...seo, path, serviceId, id: saved?.id ?? path,
      modified: saved && (!modified || saved.updatedAt > modified) ? saved.updatedAt : modified,
      canonicalUrl: canonicalUrl && ["http:", "https:"].includes(canonicalUrl.protocol) ? canonicalUrl.href : null,
      noIndex: seo.noIndex ?? false,
    };
  });
});

export async function getSeoForPath(path: string): Promise<SeoData> {
  const page = (await seoPages()).find((entry) => entry.path === path);
  if (!page) throw new Error(`Unknown SEO path: ${path}`);
  return page;
}

export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function buildMetadata(seo: SeoData, path = "/"): Metadata {
  const baseUrl = getBaseUrl();
  const canonical = seo.canonicalUrl ?? `${baseUrl}${path}`;
  const ogImage = seo.ogImage?.trim() || `${baseUrl}/og-default.png`;

  return {
    // бренд уже в заголовке — не добавляем «| ITSupport24» из шаблона ещё раз
    title: seo.title.includes("ITSupport24") ? { absolute: seo.title } : seo.title,
    description: seo.description,
    keywords: seo.keywords ?? undefined,
    alternates: { canonical },
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: seo.ogTitle?.trim() || seo.title,
      description: seo.ogDescription?.trim() || seo.description,
      url: canonical,
      siteName: process.env.NEXT_PUBLIC_SITE_NAME ?? "ITSupport24",
      locale: "ru_RU",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle?.trim() || seo.title,
      description: seo.ogDescription?.trim() || seo.description,
      images: [ogImage],
    },
  };
}

interface BusinessSettings {
  companyName: string;
  socialLinks?: unknown;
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
  const profiles = companyProfiles(settings.socialLinks);
  const street = settings.address.replace(/^\s*г\.?\s*Алматы,?\s*/i, "").trim();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#business`,
    name: settings.companyName,
    ...(profiles.length ? { sameAs: profiles.map((p) => p.url) } : {}),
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

export function breadcrumbSchema(items: { name: string; url?: string }[]) {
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
