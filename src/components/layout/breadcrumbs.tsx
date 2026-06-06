import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getBaseUrl } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schemaItems = [
    { name: "Главная", url: getBaseUrl() },
    ...items.map((item) => ({
      name: item.label,
      url: item.href ? `${getBaseUrl()}${item.href}` : undefined,
    })),
  ].filter((item) => item.url);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: schemaItems.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.url,
            })),
          }),
        }}
      />
      <nav aria-label="Хлебные крошки" className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center hover:text-primary">
          <Home className="h-4 w-4" />
        </Link>
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" />
            {item.href ? (
              <Link href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
