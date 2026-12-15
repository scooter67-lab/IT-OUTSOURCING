import guides from "./service-guides.json";

type ServiceKey = { slug: string; previousSlugs: readonly string[] };

export function matchesSlug(service: ServiceKey, slug: string) {
  return service.slug === slug || service.previousSlugs.includes(slug);
}

export function guideFor(service: ServiceKey) {
  const key = Object.keys(guides).find((slug) => matchesSlug(service, slug));
  return key ? guides[key as keyof typeof guides] : undefined;
}

export function serviceDefaults(service: ServiceKey & { title: string; shortDesc: string }) {
  const guide = guideFor(service);
  return {
    title: guide?.title ?? `${service.title} в Алматы`,
    description: guide?.description ?? service.shortDesc,
  };
}
