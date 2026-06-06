"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Wrench,
  Package,
  MessageSquare,
  Inbox,
  Search,
  Settings,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Страницы", icon: FileText },
  { href: "/admin/services", label: "Услуги", icon: Wrench },
  { href: "/admin/programs", label: "Программы", icon: Package },
  { href: "/admin/reviews", label: "Отзывы", icon: MessageSquare },
  { href: "/admin/requests", label: "Заявки", icon: Inbox },
  { href: "/admin/seo", label: "SEO", icon: Search },
  { href: "/admin/settings", label: "Настройки", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card">
      <div className="border-b border-border p-4">
        <Logo href="/admin" size="sm" />
        <p className="mt-2 text-xs text-muted-foreground">Админ-панель</p>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-border p-3">
        <Link
          href="/"
          target="_blank"
          className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium transition-colors hover:bg-muted"
        >
          <ExternalLink className="h-4 w-4" /> На сайт
        </Link>
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
        >
          <LogOut className="h-4 w-4" /> Выйти
        </Button>
      </div>
    </aside>
  );
}
