import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { WHY_US } from "@/lib/constants";

export function WhyUsSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#087cff]/10 blur-3xl" />
      </div>

      <div className="container relative mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1.4fr] lg:items-center">
        <FadeIn>
          <SectionHeading
            align="left"
            eyebrow="Наш подход"
            title={
              <>
                Почему выбирают <span className="text-gradient">нас</span>
              </>
            }
            description="Одинаково ответственно решаем задачи компаний и частных клиентов — от сервера до домашнего роутера"
          />
        </FadeIn>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2">
          {WHY_US.map((item, i) => (
            <StaggerItem key={item.title}>
              <div className="group relative h-full rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 dark:bg-[#071426]/70">
                <span className="mb-5 block font-display text-4xl font-extrabold text-primary/45 transition-colors group-hover:text-primary/70 dark:text-primary/25 dark:group-hover:text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
