"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCallbackModal } from "@/components/forms/callback-provider";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
}

const DEFAULT_TITLE = "Надёжный IT-аутсорсинг для вашего бизнеса";
const DEFAULT_SUBTITLE =
  "Обслуживание компьютеров, серверов и сетей. Более 10 лет опыта. Круглосуточный мониторинг и быстрое реагирование на инциденты.";

export function HeroSection({ title, subtitle }: HeroSectionProps) {
  const { openCallback } = useCallbackModal();

  const heroTitle = title?.trim() ? title : DEFAULT_TITLE;
  const heroSubtitle = subtitle?.trim() ? subtitle : DEFAULT_SUBTITLE;

  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="container relative mx-auto px-4 py-20 md:py-28 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-base font-medium backdrop-blur-sm md:text-lg lg:text-xl">
            IT-Outsourcing — ваш IT-отдел на аутсорсе
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {heroTitle}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80 md:text-xl">
            {heroSubtitle}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="hero"
              size="lg"
              onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Получить консультацию
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="heroOutline" size="lg" onClick={openCallback}>
              <Phone className="h-5 w-5" />
              Заказать обратный звонок
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
