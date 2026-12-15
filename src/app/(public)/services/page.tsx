import type { Metadata } from "next";
import { matchesSlug } from "@/lib/service-guide";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/shared/service-card";
import { getActiveServices } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/services");
  return buildMetadata(seo, "/services");
}

export default async function ServicesPage() {
  const services = await getActiveServices();
  const personal = ["obsluzhivanie-kompyuterov", "nastroyka-wi-fi", "videonablyudenie", "udalennaya-tehnicheskaya-podderzhka"];
  const forHome = services.filter((s) => personal.some((key) => matchesSlug(s, key)));
  const groups = [
    { name: "Обслуживание бизнеса и инфраструктуры", items: services.filter((s) => !forHome.includes(s)) },
    { name: "Помощь дома и в офисе", items: forHome },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Услуги" }]}
        title="IT-услуги в Алматы"
        description="Выберите задачу для офиса или дома. В описании каждой услуги есть примеры обращений и рекомендации по подготовке."
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        {groups.map(({ name, items }) => items.length > 0 && (
          <section key={name} className="mb-12">
            <h2 className="mb-6 font-display text-2xl font-extrabold">{name}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((service) => (
                <FadeIn key={service.slug}><ServiceCard {...service} /></FadeIn>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
