import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PROGRAM_CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import { getServiceBySlug, getPrograms, getUsefulLinks } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import type { ProgramCategory } from "@prisma/client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/programs");
  return buildMetadata(seo, "/programs");
}

export default async function ProgramsPage() {
  const [programs, usefulLinks, remote] = await Promise.all([
    getPrograms(), getUsefulLinks(), getServiceBySlug("udalennaya-tehnicheskaya-podderzhka"),
  ]);

  const grouped = programs.reduce(
    (acc, program) => {
      if (!acc[program.category]) acc[program.category] = [];
      acc[program.category].push(program);
      return acc;
    },
    {} as Record<ProgramCategory, typeof programs>,
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Программы" }]}
        title="Программы и утилиты"
        description="Полезные программы для диагностики, удалённого подключения и обслуживания IT-инфраструктуры."
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <section className="mb-10 max-w-3xl space-y-3">
          <h2 className="font-display text-2xl font-extrabold">Как выбрать программу</h2>
          <p>Чтобы узнать модель процессора или объём памяти, подойдёт CPU-Z. Для проверки состояния накопителя используйте CrystalDiskInfo. Если нужна помощь специалиста, сначала согласуйте выбор программы и время подключения.</p>
          {remote && <Link className="inline-block text-primary underline" href={`/services/${remote.slug}`}>Как проходит удалённая поддержка</Link>}
        </section>
        {Object.entries(grouped).map(([category, items]) => (
          <section key={category} className="mb-14">
            <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-extrabold">
              <span className="h-6 w-1 rounded-full bg-gradient-to-b from-[#00c8ff] to-[#087cff]" aria-hidden />
              {PROGRAM_CATEGORIES[category as ProgramCategory]}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((program) => (
                <Card
                  key={program.id}
                  className="group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div className="icon-tile h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                      <ServiceIcon name={program.icon} className="h-6 w-6" />
                    </div>
                    {program.version && (
                      <Badge variant="outline" className="border-primary/30 text-primary">
                        v{program.version}
                      </Badge>
                    )}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{program.name}</h3>
                  <p className="mb-4 line-clamp-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {program.description}
                  </p>
                  <p className="mb-5 text-xs text-muted-foreground">
                    Обновлено: {formatDate(program.updatedAt)}
                  </p>
                  <div className="flex flex-wrap gap-2 border-t border-border pt-5">
                    {program.downloadUrl && (
                      <a
                        href={program.downloadUrl}
                        {...(program.downloadUrl.startsWith("/uploads/")
                          ? { download: true }
                          : { target: "_blank", rel: "noopener noreferrer" })}
                        className={buttonVariants({ variant: "gradient" })}
                      >
                        <Download className="h-4 w-4" /> Скачать
                      </a>
                    )}
                    {program.officialUrl && (
                      <a
                        href={program.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-primary/30 px-5 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-primary/5"
                      >
                        <ExternalLink className="h-4 w-4" /> Сайт
                      </a>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {usefulLinks.length > 0 && (
          <section>
            <FadeIn>
              <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-extrabold">
                <span className="h-6 w-1 rounded-full bg-gradient-to-b from-[#00c8ff] to-[#087cff]" aria-hidden />
                Полезные сервисы
              </h2>
            </FadeIn>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {usefulLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 dark:bg-[#071426]"
                >
                  <div className="icon-tile h-11 w-11">
                    <ServiceIcon name={link.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{link.name}</p>
                    {link.description && (
                      <p className="text-sm text-muted-foreground">{link.description}</p>
                    )}
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
