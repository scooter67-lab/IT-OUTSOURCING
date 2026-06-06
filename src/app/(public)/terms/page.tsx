import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/terms");
  return buildMetadata(seo, "/terms");
}

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Пользовательское соглашение" }]} />
      <h1 className="mb-8 text-4xl font-bold">Пользовательское соглашение</h1>
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-4 text-muted-foreground">
        <p>Дата вступления в силу: {new Date().toLocaleDateString("ru-RU")}</p>
        <h2 className="text-xl font-semibold text-foreground">1. Предмет соглашения</h2>
        <p>
          Настоящее Пользовательское соглашение регулирует отношения между компанией
          IT-Outsourcing и пользователями сайта it-outsourcing.ru.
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
      </div>
    </div>
  );
}
