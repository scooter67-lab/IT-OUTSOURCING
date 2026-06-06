import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/shared/service-card";

interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  price: string;
}

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <FadeIn className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Наши услуги</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Комплексное IT-обслуживание для организаций любого масштаба
          </p>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.05}>
              <ServiceCard {...service} />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-8 text-base font-medium transition-colors hover:bg-muted"
          >
            Все услуги <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
