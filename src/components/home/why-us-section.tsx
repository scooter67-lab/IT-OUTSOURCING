import { CheckCircle2 } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { WHY_US } from "@/lib/constants";

export function WhyUsSection() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <FadeIn className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Почему выбирают нас</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Мы строим долгосрочные партнёрские отношения с каждым клиентом
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {WHY_US.map((item) => (
            <StaggerItem key={item.title}>
              <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
