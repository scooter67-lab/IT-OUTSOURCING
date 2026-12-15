import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Clock, Send } from "lucide-react";
import { companyProfiles } from "@/lib/profiles";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/forms/contact-form";
import { Card } from "@/components/ui/card";
import { getPageContent, getSiteSettings } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/contacts");
  return buildMetadata(seo, "/contacts");
}

export default async function ContactsPage() {
  const [settings, pageContent] = await Promise.all([
    getSiteSettings(),
    getPageContent("CONTACTS"),
  ]);

  const profiles = companyProfiles(settings.socialLinks);
  const mapUrl =
    settings.mapEmbedUrl ??
    `https://yandex.ru/map-widget/v1/?ll=${settings.mapLongitude}%2C${settings.mapLatitude}&z=15&pt=${settings.mapLongitude}%2C${settings.mapLatitude}%2Cpm2rdm`;

  const extraInfo =
    pageContent && typeof pageContent === "object" && "extraInfo" in pageContent
      ? String(pageContent.extraInfo ?? "")
      : "";

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Контакты" }]}
        title="Контакты ITSupport24 в Алматы"
        description={
          <>
            <p>Свяжитесь с нами любым удобным способом</p>
            {extraInfo && <p className="mt-3 whitespace-pre-line text-base">{extraInfo}</p>}
          </>
        }
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card className="p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <ContactItem icon={MapPin} label="Адрес" value={settings.address} />
              <ContactItem
                icon={Phone}
                label="Телефон"
                value={settings.phone}
                href={`tel:+${settings.phone.replace(/\D/g, "")}`}
              />
              <ContactItem
                icon={Mail}
                label="Email"
                value={settings.email}
                href={`mailto:${settings.email}`}
              />
              {settings.whatsapp && (
                <ContactItem
                  icon={MessageCircle}
                  label="WhatsApp"
                  value={settings.whatsapp}
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                />
              )}
              {settings.telegram && (
                <ContactItem
                  icon={Send}
                  label="Telegram"
                  value={settings.telegram}
                  href={`https://t.me/${settings.telegram.replace("@", "")}`}
                />
              )}
              <ContactItem icon={Clock} label="График работы" value={settings.workSchedule} />
            </div>
          </Card>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold">Выезд по Алматы и посещение офиса</h2>
            <p>Укажите район и удобное время выезда. Перед поездкой в офис свяжитесь с нами, чтобы согласовать встречу. Время ответа специалиста зависит от графика поддержки по вашему договору.</p>
            {profiles.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {profiles.map(({ label, url }) => <a key={label} className="text-primary underline" href={url}>{label}</a>)}
              </div>
            )}
          </section>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              src={mapUrl}
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Карта"
            />
          </div>
        </div>

        <FadeIn delay={0.1}>
          <Card className="p-7 md:p-9">
            <h2 className="mb-6 font-display text-2xl font-extrabold">Форма обратной связи</h2>
            <ContactForm />
          </Card>
        </FadeIn>
      </div>
      </div>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="icon-tile h-11 w-11">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} className="break-words font-semibold transition-colors hover:text-primary" target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
            {value}
          </a>
        ) : (
          <p className="font-semibold">{value}</p>
        )}
      </div>
    </div>
  );
}
