"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingInputProps {
  value: number;
  onChange: (rating: number) => void;
  error?: string;
}

export function StarRatingInput({ value, onChange, error }: StarRatingInputProps) {
  return (
    <div>
      <div className="flex gap-1" role="radiogroup" aria-label="Оценка">
        {Array.from({ length: 5 }).map((_, i) => {
          const rating = i + 1;
          return (
            <button
              key={rating}
              type="button"
              role="radio"
              aria-checked={value === rating}
              aria-label={`${rating} из 5`}
              onClick={() => onChange(rating)}
              className="rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Star
                aria-hidden
                className={cn(
                  "h-7 w-7",
                  rating <= value
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted-foreground/30",
                )}
              />
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
