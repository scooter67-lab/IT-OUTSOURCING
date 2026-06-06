"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/forms/contact-form";
import { useCallbackModal } from "@/components/forms/callback-provider";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function CtaSection() {
  const { openCallback } = useCallbackModal();

  return (
    <section id="contact-form" className="hero-gradient py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Готовы оптимизировать IT-инфраструктуру?
            </h2>
            <p className="mb-8 text-lg text-white/80">
              Оставьте заявку — мы проведём бесплатную консультацию и подберём оптимальный
              пакет обслуживания для вашей компании.
            </p>
            <Button variant="heroOutline" size="lg" onClick={openCallback}>
              <Phone className="h-5 w-5" />
              Или закажите обратный звонок
            </Button>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <h3 className="mb-4 text-xl font-semibold">Оставить заявку</h3>
              <div className="[&_label]:text-white/90 [&_input]:bg-white/10 [&_input]:border-white/20 [&_input]:text-white [&_textarea]:bg-white/10 [&_textarea]:border-white/20 [&_textarea]:text-white">
                <ContactForm compact />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
