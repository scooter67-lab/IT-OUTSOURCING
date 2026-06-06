import type { Metadata } from "next";
import Image from "next/image";
import { Users, Target, Heart, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { getAboutContent } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/about");
  return buildMetadata(seo, "/about");
}

const defaultValues = [
  { icon: Target, title: "Результат", description: "Фокусируемся на решении бизнес-задач клиента" },
  { icon: Heart, title: "Клиентоориентированность", description: "Ставим интересы клиента на первое место" },
  { icon: Shield, title: "Надёжность", description: "Гарантируем стабильную работу IT-инфраструктуры" },
  { icon: Users, title: "Команда", description: "Профессионалы с многолетним опытом" },
];

export default async function AboutPage() {
  const content = await getAboutContent();
  const team = [...content.team].sort((a, b) => a.order - b.order);

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: "О компании" }]} />

      <FadeIn>
        <h1 className="mb-4 text-4xl font-bold">О компании</h1>
        <p className="mb-12 max-w-3xl text-lg text-muted-foreground">
          IT-Outsourcing — надёжный партнёр в сфере информационных технологий с 2014 года.
        </p>
      </FadeIn>

      <div className="grid gap-12 lg:grid-cols-2">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-semibold">История компании</h2>
          <p className="leading-relaxed text-muted-foreground">{content.history}</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="mb-4 text-2xl font-semibold">Миссия</h2>
          <p className="leading-relaxed text-muted-foreground">{content.mission}</p>
        </FadeIn>
      </div>

      <section className="my-16">
        <FadeIn className="mb-8 text-center">
          <h2 className="text-2xl font-semibold">Наши ценности</h2>
        </FadeIn>
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {defaultValues.map((item) => (
            <StaggerItem key={item.title}>
              <div className="rounded-xl border border-border bg-card p-6 text-center">
                <item.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <FadeIn className="mb-16 rounded-xl border border-border bg-muted/30 p-8">
        <h2 className="mb-4 text-2xl font-semibold">Почему нам доверяют</h2>
        <p className="leading-relaxed text-muted-foreground">{content.trust}</p>
      </FadeIn>

      <section className="mb-16">
        <FadeIn className="mb-8 text-center">
          <h2 className="text-2xl font-semibold">Статистика</h2>
        </FadeIn>
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="rounded-xl border border-border bg-card p-8 text-center">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section>
        <FadeIn className="mb-8 text-center">
          <h2 className="text-2xl font-semibold">Наша команда</h2>
        </FadeIn>
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <StaggerItem key={member.id}>
              <div className="overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
                <div className="relative aspect-[4/5] bg-muted">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
