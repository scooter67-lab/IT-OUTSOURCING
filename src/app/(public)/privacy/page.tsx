import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/privacy");
  return buildMetadata(seo, "/privacy");
}

export default function PrivacyPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Политика конфиденциальности" }]} title="Политика конфиденциальности" />
      <div className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
      <Card className="space-y-4 p-7 leading-relaxed text-muted-foreground md:p-10 [&_h2]:pt-2">
        <p>Дата вступления в силу: {new Date().toLocaleDateString("ru-RU")}</p>
        <h2 className="text-xl font-semibold text-foreground">1. Общие положения</h2>
        <p>
          Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных
          данных пользователей сайта ITSupport24 (далее — «Сайт»), принадлежащего компании
          ITSupport24 (далее — «Компания»).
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
          По вопросам обработки персональных данных обращайтесь: info@itsupport24.kz
        </p>
      </Card>
      </div>
    </>
  );
}
