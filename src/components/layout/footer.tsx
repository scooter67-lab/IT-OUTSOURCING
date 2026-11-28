import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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

const linkClass = "text-[15px] text-[#a6b4c8] transition-colors hover:text-cyan-300";

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-sky-400/15 bg-[#030b19] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
        <div className="absolute -left-40 -top-40 h-80 w-[32rem] rounded-full bg-[#087cff]/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1fr]">
          <div>
            <Logo size="lg" className="text-white" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#a6b4c8]">
              Профессиональный IT-аутсорсинг для бизнеса. Обслуживание компьютеров, серверов и
              сетей.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Навигация</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Контакты</h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a href={`tel:+${settings.phone.replace(/\D/g, "")}`} className={`${linkClass} font-semibold text-white`}>
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <a href={`mailto:${settings.email}`} className={linkClass}>
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-[15px] text-[#a6b4c8]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                {settings.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Режим работы</h3>
            <p className="flex items-start gap-3 text-[15px] text-[#a6b4c8]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              {settings.workSchedule}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-[#a6b4c8] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. Все права защищены.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-cyan-300">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="transition-colors hover:text-cyan-300">
              Пользовательское соглашение
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
