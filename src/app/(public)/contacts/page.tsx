import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Clock, Send } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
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

  const mapUrl =
    settings.mapEmbedUrl ??
    `https://yandex.ru/map-widget/v1/?ll=${settings.mapLongitude}%2C${settings.mapLatitude}&z=15&pt=${settings.mapLongitude}%2C${settings.mapLatitude}%2Cpm2rdm`;

  const extraInfo =
    pageContent && typeof pageContent === "object" && "extraInfo" in pageContent
      ? String(pageContent.extraInfo ?? "")
      : "";

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: "Контакты" }]} />

      <FadeIn>
        <h1 className="mb-4 text-4xl font-bold">Контакты</h1>
        <p className={`max-w-3xl text-lg text-muted-foreground ${extraInfo ? "mb-4" : "mb-12"}`}>
          Свяжитесь с нами любым удобным способом
        </p>
        {extraInfo && (
          <p className="mb-12 max-w-3xl whitespace-pre-line text-muted-foreground">{extraInfo}</p>
        )}
      </FadeIn>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <ContactItem icon={MapPin} label="Адрес" value={settings.address} />
              <ContactItem
                icon={Phone}
                label="Телефон"
                value={settings.phone}
                href={`tel:${settings.phone.replace(/\D/g, "")}`}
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
            </CardContent>
          </Card>

          <div className="overflow-hidden rounded-xl border border-border">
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
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-semibold">Форма обратной связи</h2>
              <ContactForm />
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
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
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} className="font-medium hover:text-primary" target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
            {value}
          </a>
        ) : (
          <p className="font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}
