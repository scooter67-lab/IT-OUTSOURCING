"use client";

import { Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/forms/contact-form";
import { useCallbackModal } from "@/components/forms/callback-provider";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  const { openCallback } = useCallbackModal();

  return (
    <section id="contact-form" className="scroll-mt-24 pb-20 pt-4 md:pb-28">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-sky-400/20 bg-[#040e20] px-5 py-12 sm:px-6 text-white shadow-[0_30px_80px_-30px_rgba(0,140,255,0.45)] md:px-12 md:py-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -right-24 -top-32 h-96 w-[32rem] rounded-full bg-[#087cff]/30 blur-3xl" />
            <div className="absolute -bottom-40 -left-20 h-80 w-96 rounded-full bg-[#00c8ff]/15 blur-3xl" />
            <div className="bg-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_right,black,transparent_60%)]" />
          </div>

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <h2 className="mb-5 font-display text-[1.6rem] font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-[2.75rem]">
                Готовы оптимизировать <span className="text-gradient">IT-инфраструктуру?</span>
              </h2>
              <p className="mb-10 text-lg leading-relaxed text-[#a6b4c8]">
                Оставьте заявку — мы проведём бесплатную консультацию и подберём оптимальный
                пакет обслуживания для вашей компании.
              </p>
              <Button variant="glass" size="xl" className="w-full whitespace-normal px-5 sm:w-auto sm:px-8" onClick={openCallback}>
                <Phone className="h-5 w-5 text-cyan-400" />
                Или закажите обратный звонок
              </Button>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="dark rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-foreground backdrop-blur-md md:p-8">
                <h3 className="mb-5 text-xl font-semibold">Оставить заявку</h3>
                <ContactForm compact />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
