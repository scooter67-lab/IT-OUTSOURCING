import type { Metadata } from "next";
import { guideFor, matchesSlug } from "@/lib/service-guide";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ContactForm } from "@/components/forms/contact-form";
import { Card } from "@/components/ui/card";
import { getServiceBySlug, getActiveServices } from "@/lib/data";
import { buildMetadata, getSeoForPath, jsonLd, serviceSchema } from "@/lib/seo";
interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = await getActiveServices();
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service || service.slug !== slug) return {};
  const path = `/services/${slug}`;
  return buildMetadata(await getSeoForPath(path), path);
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  if (service.slug !== slug) permanentRedirect(`/services/${service.slug}`);
  const guide = guideFor(service);
  const active = await getActiveServices();
  const related = active.filter((item) => item.id !== service.id && guide?.related.some((key) => matchesSlug(item, key)));
  const showPrice = !service.hidePrice && !!service.price;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(serviceSchema(service)),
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
            {guide?.h1 ?? service.title}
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

              {guide && (
                <section className="mt-10 space-y-4">
                  <h2 className="font-display text-2xl font-extrabold">{guide.heading}</h2>
                  <p className="leading-relaxed">{guide.intro}</p>
                  <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
                    <p className="mb-2 text-sm font-semibold text-primary">Пример задачи</p>
                    <h3 className="mb-2 text-xl font-semibold">{guide.exampleTitle}</h3>
                    <p className="leading-relaxed">{guide.example}</p>
                  </div>
                  <h2 className="pt-6 font-display text-2xl font-extrabold">Порядок работы</h2>
                  <ol className="list-decimal space-y-3 pl-6 leading-relaxed marker:font-semibold marker:text-primary">
                    {guide.steps.map((step) => <li className="pl-2" key={step}>{step}</li>)}
                  </ol>
                </section>
              )}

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
              {guide && (
                <section className="mt-12">
                  <h2 className="mb-4 font-display text-2xl font-extrabold">Частые вопросы</h2>
                  {guide.faq.map(({ question, answer }) => (
                    <details key={question} className="border-b border-border py-4">
                      <summary className="cursor-pointer font-semibold">{question}</summary>
                      <p className="mt-3 leading-relaxed">{answer}</p>
                    </details>
                  ))}
                  {matchesSlug(service, "udalennaya-tehnicheskaya-podderzhka") && (
                    <Link href="/programs" className="mt-5 inline-block text-primary underline">Программы для удалённой помощи</Link>
                  )}
                </section>
              )}
              {related.length > 0 && (
                <section className="mt-12">
                  <h2 className="mb-5 font-display text-2xl font-extrabold">Связанные услуги</h2>
                  <div className="flex flex-wrap gap-3">
                    {related.map((item) => (
                      <Link key={item.id} href={`/services/${item.slug}`} className="rounded-2xl border border-primary/30 px-4 py-3 text-primary hover:bg-primary/10">
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </section>
              )}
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
