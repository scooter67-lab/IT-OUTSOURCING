import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PROGRAM_CATEGORIES } from "@/lib/constants";
import { getPrograms, getUsefulLinks } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import type { ProgramCategory } from "@prisma/client";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/programs");
  return buildMetadata(seo, "/programs");
}

export default async function ProgramsPage() {
  const [programs, usefulLinks] = await Promise.all([getPrograms(), getUsefulLinks()]);

  const grouped = programs.reduce(
    (acc, program) => {
      if (!acc[program.category]) acc[program.category] = [];
      acc[program.category].push(program);
      return acc;
    },
    {} as Record<ProgramCategory, typeof programs>,
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: "Программы" }]} />

      <FadeIn>
        <h1 className="mb-4 text-4xl font-bold">Программы и утилиты</h1>
        <p className="mb-12 max-w-3xl text-lg text-muted-foreground">
          Полезные программы для диагностики, удалённого подключения и обслуживания IT-инфраструктуры.
        </p>
      </FadeIn>

      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold">
            {PROGRAM_CATEGORIES[category as ProgramCategory]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((program) => (
              <Card key={program.id}>
                <CardContent className="p-6">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ServiceIcon name={program.icon} className="h-5 w-5" />
                    </div>
                    {program.version && (
                      <Badge variant="secondary">v{program.version}</Badge>
                    )}
                  </div>
                  <h3 className="mb-2 font-semibold">{program.name}</h3>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
                    {program.description}
                  </p>
                  <p className="mb-4 text-xs text-muted-foreground">
                    Обновлено: {formatDate(program.updatedAt)}
                  </p>
                  <div className="flex gap-2">
                    {program.downloadUrl && (
                      <a
                        href={program.downloadUrl}
                        {...(program.downloadUrl.startsWith("/uploads/")
                          ? { download: true }
                          : { target: "_blank", rel: "noopener noreferrer" })}
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground"
                      >
                        <Download className="h-4 w-4" /> Скачать
                      </a>
                    )}
                    {program.officialUrl && (
                      <a
                        href={program.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-muted"
                      >
                        <ExternalLink className="h-4 w-4" /> Сайт
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {usefulLinks.length > 0 && (
        <section>
          <FadeIn>
            <h2 className="mb-6 text-2xl font-semibold">Полезные сервисы</h2>
          </FadeIn>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {usefulLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ServiceIcon name={link.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">{link.name}</p>
                  {link.description && (
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
