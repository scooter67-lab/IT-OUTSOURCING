import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/shared/service-icon";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  price?: string;
}

export function ServiceCard({ slug, title, shortDesc, icon, price }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`}>
      <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <CardContent className="flex h-full flex-col p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ServiceIcon name={icon} className="h-6 w-6" />
          </div>
          <h3 className="mb-2 font-semibold">{title}</h3>
          <p className="flex-1 text-sm text-muted-foreground">{shortDesc}</p>
          {price && (
            <p className="mt-3 text-sm font-medium text-primary">{price}</p>
          )}
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Подробнее <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
