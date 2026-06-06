import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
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

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: "Услуги" }]} />

      <FadeIn>
        <h1 className="mb-4 text-4xl font-bold">Услуги</h1>
        <p className="mb-12 max-w-3xl text-lg text-muted-foreground">
          Полный спектр IT-услуг для вашего бизнеса — от обслуживания рабочих станций до
          администрирования серверов и внедрения облачных решений.
        </p>
      </FadeIn>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <FadeIn key={service.slug} delay={i * 0.05}>
            <ServiceCard {...service} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
