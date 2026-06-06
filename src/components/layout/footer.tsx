import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { Logo } from "@/components/shared/logo";

interface FooterProps {
  settings: {
    companyName: string;
    phone: string;
    email: string;
    address: string;
    workSchedule: string;
  };
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="lg" />
            <p className="mt-4 text-sm text-muted-foreground">
              Профессиональный IT-аутсорсинг для бизнеса. Обслуживание компьютеров, серверов и
              сетей.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Навигация</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Контакты</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href={`tel:${settings.phone.replace(/\D/g, "")}`} className="hover:text-primary">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${settings.email}`} className="hover:text-primary">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {settings.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Режим работы</h3>
            <p className="text-sm text-muted-foreground">{settings.workSchedule}</p>
            <div className="mt-4 space-y-2 text-sm">
              <Link href="/privacy" className="block text-muted-foreground hover:text-primary">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="block text-muted-foreground hover:text-primary">
                Пользовательское соглашение
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {settings.companyName}. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
