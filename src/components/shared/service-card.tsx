import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  price?: string;
  hidePrice?: boolean;
}

export function ServiceCard({ slug, title, shortDesc, icon, price, hidePrice }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} className="group block h-full">
      <Card className="relative flex h-full flex-col overflow-hidden p-7 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-[0_18px_40px_-18px_rgba(0,170,255,0.45)]">
        <span
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        />
        <div className="icon-tile mb-6 h-14 w-14 transition-transform duration-300 group-hover:scale-110">
          <ServiceIcon name={icon} className="h-7 w-7" />
        </div>
        <h3 className="mb-2 text-lg font-semibold">{title}</h3>
        <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">{shortDesc}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          {hidePrice === false && price ? (
            <span className="text-sm font-semibold text-foreground">{price}</span>
          ) : (
            <span className="text-sm text-muted-foreground">Цена по запросу</span>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Подробнее
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
