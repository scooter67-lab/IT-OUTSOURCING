import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/shared/service-card";
import { SectionHeading } from "@/components/shared/section-heading";

interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  price: string;
  hidePrice: boolean;
}

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <FadeIn className="mb-14">
          <SectionHeading
            eyebrow="Что мы делаем"
            title={
              <>
                Наши <span className="text-gradient">услуги</span>
              </>
            }
            description="Комплексное IT-обслуживание компаний любого масштаба и оперативная помощь частным клиентам"
          />
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.05}>
              <ServiceCard {...service} />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/30 px-8 text-base font-semibold transition-colors hover:border-primary/60 hover:bg-primary/5"
          >
            Все услуги <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
