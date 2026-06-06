import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/privacy");
  return buildMetadata(seo, "/privacy");
}

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Политика конфиденциальности" }]} />
      <h1 className="mb-8 text-4xl font-bold">Политика конфиденциальности</h1>
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-4 text-muted-foreground">
        <p>Дата вступления в силу: {new Date().toLocaleDateString("ru-RU")}</p>
        <h2 className="text-xl font-semibold text-foreground">1. Общие положения</h2>
        <p>
          Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных
          данных пользователей сайта IT-Outsourcing (далее — «Сайт»), принадлежащего компании
          IT-Outsourcing (далее — «Компания»).
        </p>
        <h2 className="text-xl font-semibold text-foreground">2. Собираемые данные</h2>
        <p>
          При заполнении форм обратной связи мы можем собирать: имя, номер телефона, адрес
          электронной почты и текст сообщения. Также автоматически собираются технические данные:
          IP-адрес, тип браузера, время посещения.
        </p>
        <h2 className="text-xl font-semibold text-foreground">3. Цели обработки</h2>
        <p>
          Персональные данные используются для связи с пользователем, обработки заявок,
          улучшения качества услуг и анализа посещаемости сайта.
        </p>
        <h2 className="text-xl font-semibold text-foreground">4. Защита данных</h2>
        <p>
          Компания принимает необходимые организационные и технические меры для защиты
          персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.
        </p>
        <h2 className="text-xl font-semibold text-foreground">5. Cookies</h2>
        <p>
          Сайт использует файлы cookies для обеспечения корректной работы и анализа трафика.
          Пользователь может отключить cookies в настройках браузера.
        </p>
        <h2 className="text-xl font-semibold text-foreground">6. Контакты</h2>
        <p>
          По вопросам обработки персональных данных обращайтесь: info@it-outsourcing.ru
        </p>
      </div>
    </div>
  );
}
