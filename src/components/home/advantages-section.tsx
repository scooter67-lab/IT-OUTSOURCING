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

export function AdvantagesSection() {
  return (
    <section className="border-b border-border bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {ADVANTAGES.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={item.title}>
                <div className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-md">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
