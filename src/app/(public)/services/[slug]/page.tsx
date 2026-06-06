import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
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
      title: `${service.title} | IT-Outsourcing`,
      description: service.shortDesc,
    },
    `/services/${slug}`,
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema(service)),
        }}
      />

      <div className="container mx-auto px-4 py-12">
        <Breadcrumbs
          items={[
            { label: "Услуги", href: "/services" },
            { label: service.title },
          ]}
        />

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FadeIn>
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ServiceIcon name={service.icon} className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold md:text-4xl">{service.title}</h1>
                  <p className="mt-1 text-lg text-primary font-medium">{service.price}</p>
                </div>
              </div>

              <p className="mb-8 text-lg text-muted-foreground">{service.shortDesc}</p>

              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="leading-relaxed whitespace-pre-line">{service.description}</p>
              </div>

              <h2 className="mb-4 mt-10 text-2xl font-semibold">Преимущества</h2>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Оставить заявку</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Стоимость: <strong>{service.price}</strong>
                </p>
                <ContactForm compact />
                <Link
                  href="/contacts"
                  className="mt-4 flex h-10 w-full items-center justify-center rounded-lg border border-border text-sm font-medium transition-colors hover:bg-muted"
                >
                  Все контакты
                </Link>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
