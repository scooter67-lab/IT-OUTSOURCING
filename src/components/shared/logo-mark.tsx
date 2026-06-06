"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  const gradientId = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      <path
        d="M10.5 14.5C10.5 14.5 12 11.5 16 9.5C20.5 7.2 26 7 30.5 9.5C36 12.5 39 18 39 24C39 30 36 35.5 30.5 38.5C26 40.8 20.5 41 16 39C12.5 37.5 10.5 34.5 10.5 34.5"
        stroke={`url(#${gradientId})`}
        strokeWidth="3"
        strokeLinecap="round"
      />

      <circle cx="6" cy="17" r="2.25" fill={`url(#${gradientId})`} />
      <circle cx="5" cy="24" r="2.25" fill={`url(#${gradientId})`} />
      <circle cx="6" cy="31" r="2.25" fill={`url(#${gradientId})`} />

      <path
        d="M8 17H13M7 24H13M8 31H13"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.25"
        strokeLinecap="round"
      />

      <rect
        x="20"
        y="12"
        width="8"
        height="24"
        rx="2"
        fill={`url(#${gradientId})`}
        fillOpacity="0.15"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
      />

      <path
        d="M22.5 19.5H25.5M22.5 24H25.5M22.5 28.5H25.5"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
