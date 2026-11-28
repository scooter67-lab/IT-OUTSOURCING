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
    mark: "h-9 w-9 sm:h-10 sm:w-10",
    text: "text-base sm:text-xl",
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
        "inline-flex items-center text-foreground",
        gap,
        className,
      )}
    >
      <LogoMark className={mark} />
      {showText && (
        <span
          className={cn(
            "select-none font-display font-extrabold uppercase leading-none tracking-wide",
            text,
            compact && "hidden sm:inline",
          )}
        >
          ITSupport
          <span className="bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
            24
          </span>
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
