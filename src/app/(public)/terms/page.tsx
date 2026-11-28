import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/terms");
  return buildMetadata(seo, "/terms");
}

export default function TermsPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Пользовательское соглашение" }]} title="Пользовательское соглашение" />
      <div className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
      <Card className="space-y-4 p-7 leading-relaxed text-muted-foreground md:p-10 [&_h2]:pt-2">
        <p>Дата вступления в силу: {new Date().toLocaleDateString("ru-RU")}</p>
        <h2 className="text-xl font-semibold text-foreground">1. Предмет соглашения</h2>
        <p>
          Настоящее Пользовательское соглашение регулирует отношения между компанией
          ITSupport24 и пользователями сайта itsupport24.kz.
        </p>
        <h2 className="text-xl font-semibold text-foreground">2. Использование сайта</h2>
        <p>
          Пользователь обязуется использовать Сайт в соответствии с законодательством РФ и
          не предпринимать действий, нарушающих работу Сайта.
        </p>
        <h2 className="text-xl font-semibold text-foreground">3. Интеллектуальная собственность</h2>
        <p>
          Все материалы Сайта, включая тексты, изображения, логотипы, являются собственностью
          Компании и защищены законодательством об интеллектуальной собственности.
        </p>
        <h2 className="text-xl font-semibold text-foreground">4. Ограничение ответственности</h2>
        <p>
          Компания не несёт ответственности за временную недоступность Сайта, а также за
          убытки, возникшие в результате использования или невозможности использования Сайта.
        </p>
        <h2 className="text-xl font-semibold text-foreground">5. Изменения</h2>
        <p>
          Компания оставляет за собой право изменять условия настоящего Соглашения.
          Актуальная версия всегда доступна на данной странице.
        </p>
      </Card>
      </div>
    </>
  );
}
