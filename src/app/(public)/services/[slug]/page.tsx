import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ContactForm } from "@/components/forms/contact-form";
import { Card } from "@/components/ui/card";
import { getServiceBySlug, getActiveServices } from "@/lib/data";
import { buildMetadata, getSeoForPath, serviceSchema } from "@/lib/seo";
interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const services = await getActiveServices();
    return services.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};

  if (service.seo) {
    return buildMetadata(
      {
        title: service.seo.title,
        description: service.seo.description,
        keywords: service.seo.keywords,
        ogTitle: service.seo.ogTitle,
        ogDescription: service.seo.ogDescription,
        ogImage: service.seo.ogImage,
        canonicalUrl: service.seo.canonicalUrl,
        noIndex: service.seo.noIndex,
      },
      `/services/${slug}`,
    );
  }

  const seo = await getSeoForPath(`/services/${slug}`);
  return buildMetadata(
    {
      ...seo,
      title: `${service.title} в Алматы | ITSupport24`,
      description: `${service.shortDesc.trim().replace(/\.+$/, "")}. Работаем в Алматы: выезд специалиста, договор и гарантия. Оставьте заявку — ITSupport24.`,
    },
    `/services/${slug}`,
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const showPrice = !service.hidePrice && !!service.price;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema(service)),
        }}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Услуги", href: "/services" },
          { label: service.title },
        ]}
        title={
          <span className="flex items-center gap-5">
            <span className="icon-tile h-16 w-16 md:h-20 md:w-20">
              <ServiceIcon name={service.icon} className="h-8 w-8 md:h-10 md:w-10" />
            </span>
            {service.title}
          </span>
        }
        description={service.shortDesc}
      >
        <p className="mt-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-5 py-2 text-base font-semibold text-primary">
          {showPrice ? service.price : "Стоимость рассчитываем индивидуально"}
        </p>
      </PageHeader>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FadeIn>
              <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/85">{service.description}</p>

              <h2 className="mb-6 mt-12 font-display text-2xl font-extrabold md:text-3xl">Преимущества</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 p-5 dark:bg-[#071426]/60"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <Card className="sticky top-28 p-7">
              {showPrice ? (
                <>
                  <h3 className="mb-1 text-xl font-semibold">Оставить заявку</h3>
                  <p className="mb-6 text-sm text-muted-foreground">
                    Стоимость: <strong className="text-foreground">{service.price}</strong>
                  </p>
                </>
              ) : (
                <>
                  <h3 className="mb-1 text-xl font-semibold">Узнать стоимость</h3>
                  <p className="mb-6 text-sm text-muted-foreground">
                    Оставьте заявку — уточним задачу и назовём точную цену.
                  </p>
                </>
              )}
              <ContactForm compact />
              <Link
                href="/contacts"
                className="mt-4 flex h-11 w-full items-center justify-center rounded-full border border-primary/30 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-primary/5"
              >
                Все контакты
              </Link>
            </Card>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
