"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useCallbackModal } from "@/components/forms/callback-provider";
import { Logo } from "@/components/shared/logo";

interface HeaderProps {
  phone?: string;
  services?: { title: string; slug: string }[];
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const navLinkClass =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-medium text-white/90 transition-colors hover:text-white 2xl:px-4";
const navLinkActiveClass =
  "bg-gradient-to-b from-[#0b4fb3] to-[#083a8a] text-white shadow-[0_0_18px_rgba(14,165,233,0.35)] ring-1 ring-sky-400/30";

export function Header({ phone, services = [] }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCallback } = useCallbackModal();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#040b1a]/85 text-white backdrop-blur-lg">
      <div className="container mx-auto flex h-18 items-center justify-between gap-4 px-4 lg:h-22">
        <Logo size="md" compact className="text-white" />

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);

            if (link.href === "/services" && services.length > 0) {
              return (
                <div key={link.href} className="group relative">
                  <Link href={link.href} className={cn(navLinkClass, active && navLinkActiveClass)}>
                    {link.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="max-h-[70vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#071226]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="block rounded-xl px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-cyan-300"
                        >
                          {service.title}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        className="mt-1 block rounded-xl border-t border-white/10 px-3 py-2 text-sm font-medium text-cyan-300 hover:bg-white/5"
                      >
                        Все услуги →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link key={link.href} href={link.href} className={cn(navLinkClass, active && navLinkActiveClass)}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          {phone && (
            <a
              href={`tel:+${phone.replace(/\D/g, "")}`}
              className="hidden items-center gap-2.5 whitespace-nowrap text-[15px] font-medium text-white md:flex xl:hidden 2xl:flex"
            >
              <Phone className="h-5 w-5 text-cyan-400" />
              {phone}
            </a>
          )}
          {phone && <span className="hidden h-8 w-px bg-white/15 md:block xl:hidden 2xl:block" aria-hidden />}
          <span className="[&_button:hover]:bg-white/10">
            <ThemeToggle />
          </span>
          <Button
            variant="gradient"
            className="hidden h-11 px-6 text-[15px] sm:inline-flex"
            onClick={openCallback}
          >
            <Phone className="h-4 w-4" />
            Обратный звонок
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-white/10 xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-white/10 bg-[#040b1a] px-4 py-4 xl:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block rounded-lg px-3 py-2.5 text-sm font-medium text-white/90",
                isActive(pathname, link.href) && "bg-white/10 text-cyan-300",
              )}
            >
              {link.label}
            </Link>
          ))}
          {phone && (
            <a
              href={`tel:+${phone.replace(/\D/g, "")}`}
              className="mt-2 flex items-center gap-2 px-3 py-2.5 text-sm font-medium md:hidden"
            >
              <Phone className="h-4 w-4 text-cyan-400" />
              {phone}
            </a>
          )}
          <Button
            variant="gradient"
            className="mt-3 w-full"
            onClick={() => { setMobileOpen(false); openCallback(); }}
          >
            Обратный звонок
          </Button>
        </nav>
      )}
    </header>
  );
}
