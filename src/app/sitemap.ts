import type { MetadataRoute } from "next";
import { seoPages } from "@/lib/seo";
import { getBaseUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();

  const pages = await seoPages();
  return pages.flatMap(({ path, canonicalUrl, noIndex, modified }) => {
    const url = new URL(baseUrl + path).href;
    if (noIndex || (canonicalUrl && new URL(canonicalUrl, baseUrl).href !== url)) return [];
    return [{ url, lastModified: modified }];
  });
}
