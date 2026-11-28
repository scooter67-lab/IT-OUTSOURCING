import { Award, FileText, Monitor, Shield, Truck, Zap } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { ADVANTAGES } from "@/lib/constants";

const iconMap = {
  award: Award,
  zap: Zap,
  "file-text": FileText,
  monitor: Monitor,
  truck: Truck,
  shield: Shield,
};

/** Compact strip of company advantages: one glass panel instead of six separate cards. */
export function AdvantagesSection() {
  return (
    <section className="relative -mt-px pb-4 pt-4 md:pt-0">
      <div className="container mx-auto px-4">
        <StaggerContainer className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card/80 backdrop-blur-md sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3 xl:grid-cols-6 xl:divide-x dark:bg-gradient-to-b dark:from-[#0a1b35]/90 dark:to-[#061223]/90">
          {ADVANTAGES.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={item.title} className="group flex items-start gap-4 p-6 transition-colors hover:bg-primary/[0.04] xl:flex-col xl:gap-3">
                <div className="icon-tile h-11 w-11 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="mb-1 text-[15px] font-semibold leading-snug">{item.title}</h3>
                  <p className="text-sm leading-snug text-muted-foreground">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
