import type { Metadata } from "next";
import {
  Banknote,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  HardDrive,
  Laptop,
  MessageCircle,
  Monitor,
  Printer,
  Router,
  Search,
  Server,
  Truck,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { BuybackForm } from "@/components/forms/buyback-form";
import { Card } from "@/components/ui/card";
import { getSiteSettings } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/buyback");
  return buildMetadata(seo, "/buyback");
}

const DEVICES = [
  { icon: Laptop, title: "Ноутбуки", text: "Бизнес-серии, игровые, ультрабуки, MacBook" },
  { icon: Cpu, title: "Компьютеры и моноблоки", text: "Офисные и мощные рабочие станции" },
  { icon: Monitor, title: "Мониторы", text: "От 22 дюймов, включая профессиональные" },
  { icon: Server, title: "Серверы и СХД", text: "Стоечные и башенные серверы, хранилища" },
  { icon: Router, title: "Сетевое оборудование", text: "Коммутаторы, маршрутизаторы, точки доступа" },
  { icon: Printer, title: "Принтеры и МФУ", text: "Лазерные, струйные, офисные МФУ" },
  { icon: HardDrive, title: "Комплектующие", text: "Процессоры, видеокарты, память, SSD" },
];

const STEPS = [
  { icon: ClipboardCheck, title: "Заявка", text: "Опишите технику в форме или пришлите фото в мессенджер." },
  { icon: Search, title: "Оценка", text: "Назовём предварительную цену в течение рабочего дня." },
  { icon: Truck, title: "Осмотр", text: "Приедем сами или примем технику в офисе, проверим на месте." },
  { icon: Banknote, title: "Оплата", text: "Наличными или переводом сразу после проверки. Для юрлиц — по договору." },
];

const BENEFITS = [
  "Бесплатная оценка без обязательств",
  "Оплата в день сделки",
  "Бесплатный вывоз по Алматы от 3 единиц",
  "Работаем с юрлицами: договор, акт, закрывающие документы",
  "Гарантированное удаление данных с накопителей",
  "Выкупаем и неисправную технику",
];

export default async function BuybackPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Выкуп техники" }]}
        title={
          <>
            Выкуп б/у <span className="text-gradient">компьютерной техники</span>
          </>
        }
        description="Оценим и выкупим ноутбуки, компьютеры, серверы и оргтехнику — у компаний и частных лиц. Быстро, честно, с оплатой в день сделки."
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <FadeIn>
          <h2 className="mb-6 font-display text-2xl font-extrabold md:text-3xl">Что мы выкупаем</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEVICES.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="flex items-start gap-4 p-5">
                <div className="icon-tile h-11 w-11">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </Card>
            ))}
          </div>
        </FadeIn>

        <FadeIn>
          <h2 className="mb-6 mt-14 font-display text-2xl font-extrabold md:text-3xl">Как проходит выкуп</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-2xl border border-border bg-card/60 p-5 dark:bg-[#071426]/60">
                <div className="mb-3 flex items-center gap-3">
                  <div className="icon-tile h-10 w-10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-primary">Шаг {i + 1}</span>
                </div>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </FadeIn>

        <section className="mt-12 max-w-3xl space-y-3">
          <h2 className="font-display text-2xl font-extrabold">Что подготовить перед передачей техники</h2>
          <p>Укажите модель, комплектацию и состояние устройства. Для партии из офиса приложите перечень моделей и количество единиц. На фото покажите корпус, экран и заметные дефекты. Не включайте в кадр документы и личные данные.</p>
          <p>Заранее сохраните нужные файлы, выйдите из своих аккаунтов и уточните порядок удаления данных с накопителей до передачи устройства.</p>
        </section>

        <div id="buyback-form" className="mt-14 grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_1.4fr]">
          <FadeIn>
            <h2 className="mb-6 font-display text-2xl font-extrabold md:text-3xl">Почему выгодно с нами</h2>
            <ul className="space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
            {settings.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Здравствуйте! Хочу оценить технику для выкупа.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-primary/5"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                Отправить фото в WhatsApp
              </a>
            )}
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="p-7 md:p-9">
              <h2 className="mb-1 font-display text-2xl font-extrabold">Оценить технику</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Заполните форму — перезвоним и назовём цену. Оценка бесплатная.
              </p>
              <BuybackForm />
            </Card>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
