"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  const gradientId = useId().replace(/:/g, "");
  const stroke = `url(#${gradientId})`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="8" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Cloud outline, open at the bottom where the circuit traces exit */}
      <path
        d="M18.5 36H14C9 36 5 32.4 5 28C5 23.9 8.2 20.6 12.6 20.1C13.3 14.4 18.1 10 24 10C29.6 10 34.3 13.9 35.4 19.3C39.8 19.8 43 23.5 43 28C43 32.4 39.4 36 35 36H29.5"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Circuit traces */}
      <path
        d="M24 21V42M19.5 25V31L17 33.5V40M28.5 25V31L31 33.5V40"
        stroke={stroke}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="20" r="2.25" fill={stroke} />
      <circle cx="19.5" cy="24" r="2.25" fill={stroke} />
      <circle cx="28.5" cy="24" r="2.25" fill={stroke} />
      <circle cx="17" cy="41.5" r="1.75" fill={stroke} />
      <circle cx="31" cy="41.5" r="1.75" fill={stroke} />
    </svg>
  );
}
