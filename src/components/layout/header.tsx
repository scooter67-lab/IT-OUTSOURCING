"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useCallbackModal } from "@/components/forms/callback-provider";
import { Logo } from "@/components/shared/logo";

export function Header({ phone }: { phone?: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCallback } = useCallbackModal();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:h-18">
        <Logo size="md" compact />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                pathname === link.href && "bg-muted text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {phone && (
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="hidden items-center gap-1 text-sm font-medium text-primary md:flex"
            >
              <Phone className="h-4 w-4" />
              {phone}
            </a>
          )}
          <ThemeToggle />
          <Button size="sm" className="hidden sm:inline-flex" onClick={openCallback}>
            Обратный звонок
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border bg-background px-4 py-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block rounded-lg px-3 py-2.5 text-sm font-medium",
                pathname === link.href && "bg-muted text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button className="mt-3 w-full" onClick={() => { setMobileOpen(false); openCallback(); }}>
            Обратный звонок
          </Button>
        </nav>
      )}
    </header>
  );
}
