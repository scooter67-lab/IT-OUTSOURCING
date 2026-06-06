"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/shared/logo-mark";

const sizeMap = {
  sm: {
    mark: "h-7 w-7",
    text: "text-[0.7rem] sm:text-xs",
    gap: "gap-2",
  },
  md: {
    mark: "h-8 w-8 sm:h-9 sm:w-9",
    text: "text-xs sm:text-sm",
    gap: "gap-2 sm:gap-2.5",
  },
  lg: {
    mark: "h-10 w-10 sm:h-11 sm:w-11",
    text: "text-sm sm:text-base",
    gap: "gap-2.5 sm:gap-3",
  },
  xl: {
    mark: "h-12 w-12 sm:h-14 sm:w-14",
    text: "text-base sm:text-lg",
    gap: "gap-3",
  },
} as const;

interface LogoProps {
  className?: string;
  href?: string | null;
  size?: keyof typeof sizeMap;
  showText?: boolean;
  compact?: boolean;
}

export function Logo({
  className,
  href = "/",
  size = "md",
  showText = true,
  compact = false,
}: LogoProps) {
  const { mark, text, gap } = sizeMap[size];

  const content = (
    <span
      className={cn(
        "inline-flex items-center",
        gap,
        className,
      )}
    >
      <LogoMark className={mark} />
      {showText && (
        <span
          className={cn(
            "select-none font-bold uppercase leading-none tracking-[0.14em]",
            text,
            compact && "hidden sm:inline",
          )}
        >
          <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-blue-400">
            IT-
          </span>
          <span className="text-foreground">Outsourcing</span>
        </span>
      )}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90">
      {content}
    </Link>
  );
}
