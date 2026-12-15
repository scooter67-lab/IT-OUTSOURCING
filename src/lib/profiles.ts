export const profileLabels = {
  googleMaps: "Google Maps",
  yandexMaps: "Яндекс Карты",
  twoGis: "2ГИС",
};

export function companyProfiles(data: unknown) {
  if (!data || typeof data !== "object") return [];
  return Object.entries(profileLabels).flatMap(([key, label]) => {
    const url = (data as Record<string, unknown>)[key];
    if (typeof url !== "string" || !URL.canParse(url) || new URL(url).protocol !== "https:") return [];
    return [{ label, url }];
  });
}
