import type { Metadata } from "next";
import Image from "next/image";
import { Users, Target, Heart, Shield } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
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

const SHOW_TEAM = false;

export default async function AboutPage() {
  const content = await getAboutContent();
  const team = [...content.team].sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "О компании" }]}
        title="О компании"
        description="ITSupport24 — надёжный партнёр в сфере информационных технологий с 2014 года."
      >
        <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {content.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="h-full rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-sm md:p-6 dark:bg-[#071426]/60">
                <p className="text-gradient font-display text-3xl font-extrabold md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground md:text-base">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageHeader>

      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <Card className="h-full p-7 md:p-9">
              <h2 className="mb-4 font-display text-2xl font-extrabold">История компании</h2>
              <p className="leading-relaxed text-muted-foreground">{content.history}</p>
            </Card>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Card className="h-full p-7 md:p-9">
              <h2 className="mb-4 font-display text-2xl font-extrabold">Миссия</h2>
              <p className="leading-relaxed text-muted-foreground">{content.mission}</p>
            </Card>
          </FadeIn>
        </div>

        <section className="my-20">
          <FadeIn className="mb-10">
            <SectionHeading
              title={
                <>
                  Наши <span className="text-gradient">ценности</span>
                </>
              }
            />
          </FadeIn>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {defaultValues.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <div className="icon-tile mb-5 h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        <FadeIn className="relative mb-20 overflow-hidden rounded-3xl border border-primary/25 p-8 md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-96 rounded-full bg-[#087cff]/20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
            <div className="icon-tile h-14 w-14">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h2 className="mb-3 font-display text-2xl font-extrabold md:text-3xl">Почему нам доверяют</h2>
              <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{content.trust}</p>
              <p className="mt-4 max-w-3xl leading-relaxed">Перед началом обслуживания обсудите с инженером, какие системы критичны для работы офиса. Уточните, кто принимает заявки, как согласуются выезды по Алматы и в какие часы специалист реагирует на оповещения мониторинга.</p>
            </div>
          </div>
        </FadeIn>

        {/* Блок «Наша команда» временно скрыт. Чтобы вернуть — SHOW_TEAM = true */}
        {SHOW_TEAM && (
        <section>
          <FadeIn className="mb-10">
            <SectionHeading
              title={
                <>
                  Наша <span className="text-gradient">команда</span>
                </>
              }
            />
          </FadeIn>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.id}>
                <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <div className="relative aspect-[4/5] bg-muted">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#030b19]/80 to-transparent" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-primary">{member.role}</p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
        )}
      </div>
    </>
  );
}
