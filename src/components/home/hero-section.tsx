"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Handshake, Phone, Rocket, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCallbackModal } from "@/components/forms/callback-provider";
import { HeroBackground } from "@/components/home/hero-background";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  office?: string;
  home?: string;
}

const DEFAULT_TITLE = "IT-поддержка для бизнеса и дома в Алматы";
const DEFAULT_SUBTITLE =
  "Обслуживаем компьютеры, серверы и сети компаний, а также помогаем частным клиентам с ноутбуками, домашним Wi-Fi и видеонаблюдением. Удалённо или с выездом — быстро, аккуратно и с гарантией.";

const FEATURES = [
  { icon: Clock, title: "24/7", text: "Круглосуточный мониторинг" },
  { icon: ShieldCheck, text: "Гарантия на работы" },
  { icon: Zap, text: "Быстрое реагирование" },
  { icon: Handshake, text: "Для компаний и частных лиц" },
];

/** Splits the title into lines and highlights the "IT-…" word, as in the reference design. */
function HeroTitle({ title }: { title: string }) {
  const match = title.match(/IT-\S+/);
  if (!match || match.index === undefined) return <>{title}</>;

  const before = title.slice(0, match.index).trim();
  const after = title.slice(match.index + match[0].length).trim();

  return (
    <>
      {before && <span className="block">{before}</span>}{" "}
      <span className="block bg-gradient-to-r from-[#19d3f5] via-[#16b8f3] to-[#1a8cf0] bg-clip-text text-transparent">
        {match[0]}
      </span>{" "}
      {after && <span className="block">{after}</span>}
    </>
  );
}

export function HeroSection({ title, subtitle, office, home }: HeroSectionProps) {
  const { openCallback } = useCallbackModal();

  const heroTitle = title?.trim() ? title : DEFAULT_TITLE;
  const heroSubtitle = subtitle?.trim() ? subtitle : DEFAULT_SUBTITLE;

  return (
    <section className="relative overflow-hidden bg-[#030a19] text-white">
      <HeroBackground />

      <div className="container relative mx-auto grid grid-cols-1 items-center gap-10 px-4 pb-16 pt-12 md:pb-20 md:pt-16 lg:min-h-[calc(100vh-5.5rem)] lg:grid-cols-[1.3fr_1fr] lg:py-14">
        <div className="relative z-10 min-w-0">
          <span className="mb-7 inline-flex max-w-full items-center gap-3 rounded-full border border-sky-400/30 bg-[#06142e]/70 px-5 py-2.5 text-sm text-white/90 shadow-[0_0_24px_rgba(14,165,233,0.12)] backdrop-blur-sm md:text-base">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            ITSupport24 — IT-помощь для бизнеса и частных клиентов
          </span>

          <h1 className="mb-7 font-display text-[clamp(2rem,4.4vw,4.75rem)] min-[400px]:text-[clamp(2.4rem,4.4vw,4.75rem)] font-extrabold leading-[1.08] tracking-tight">
            <HeroTitle title={heroTitle} />
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-[#a3b1c6] md:text-xl">{heroSubtitle}</p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              variant="gradient"
              size="xl"
              className="px-6 sm:px-8"
              onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Rocket className="h-5 w-5" />
              Получить консультацию
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="glass" size="xl" className="px-6 sm:px-8" onClick={openCallback}>
              <Phone className="h-5 w-5 text-cyan-400" />
              Заказать обратный звонок
            </Button>
          </div>

          {(office || home) && (
            <nav aria-label="Выбрать помощь" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-cyan-300">
              {office && <Link className="hover:underline" href={`/services/${office}`}>Обслуживание офиса →</Link>}
              {home && <Link className="hover:underline" href={`/services/${home}`}>Помощь с компьютером дома →</Link>}
            </nav>
          )}

          <ul className="mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-0">
            {FEATURES.map(({ icon: Icon, title: featureTitle, text }, i) => (
              <li
                key={text}
                className={`flex min-w-0 items-center gap-2.5 sm:gap-3 sm:px-4 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-white/15"}`}
              >
                <Icon className="h-7 w-7 shrink-0 text-cyan-400 sm:h-8 sm:w-8" strokeWidth={1.75} />
                <span className="min-w-0 text-sm leading-snug text-white/80 [hyphens:auto]">
                  {featureTitle && <span className="block text-lg font-bold text-white">{featureTitle}</span>}
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
          <div className="hero-float">
            <Image
              src="/images/hero-infrastructure.webp"
              alt="Серверная инфраструктура, облако и защита данных"
              width={788}
              height={640}
              priority
              sizes="(min-width: 1024px) 45vw, (min-width: 640px) 512px, 90vw"
              className="hero-illustration-mask h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
