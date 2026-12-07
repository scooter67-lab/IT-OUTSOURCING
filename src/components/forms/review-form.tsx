"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { publicReviewFormSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StarRatingInput } from "@/components/forms/star-rating-input";
import { ConsentNote } from "@/components/forms/consent-note";
import type { z } from "zod";

type FormData = z.infer<typeof publicReviewFormSchema>;

interface ReviewFormProps {
  compact?: boolean;
}

export function ReviewForm({ compact = false }: ReviewFormProps) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(publicReviewFormSchema),
    defaultValues: { rating: 0 },
  });

  const onSubmit = async (data: FormData) => {
    setError("");
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setSuccess(true);
      reset({ clientName: "", company: "", text: "", rating: 0 });
      return;
    }

    const body = await res.json().catch(() => ({}));
    setError(
      typeof body.error === "string"
        ? body.error
        : res.status === 429
          ? "Слишком много попыток. Попробуйте позже."
          : "Не удалось отправить отзыв. Попробуйте позже.",
    );
  };

  if (success) {
    return (
      <div className="rounded-xl bg-emerald-500/10 p-6 text-center">
        <p className="font-medium text-emerald-600 dark:text-emerald-400">
          Спасибо за отзыв! Он отправлен на модерацию и появится на сайте после проверки.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setSuccess(false)}>
          Написать ещё
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <Label htmlFor="review-name">Ваше имя *</Label>
          <Input id="review-name" {...register("clientName")} placeholder="Иван Иванов" />
          {errors.clientName && (
            <p className="mt-1 text-xs text-destructive">{errors.clientName.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="review-company">Компания</Label>
          <Input id="review-company" {...register("company")} placeholder="ТОО «Компания»" />
        </div>
      </div>

      <div>
        <Label className="mb-2 block">Оценка *</Label>
        <Controller
          name="rating"
          control={control}
          render={({ field }) => (
            <StarRatingInput
              value={field.value}
              onChange={field.onChange}
              error={errors.rating?.message}
            />
          )}
        />
      </div>

      <div>
        <Label htmlFor="review-text">Ваш отзыв *</Label>
        <Textarea
          id="review-text"
          {...register("text")}
          placeholder="Расскажите о вашем опыте работы с нами..."
          rows={compact ? 3 : 5}
        />
        {errors.text && (
          <p className="mt-1 text-xs text-destructive">{errors.text.message}</p>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Отзыв будет опубликован после проверки модератором.
      </p>

      <Button type="submit" variant="gradient" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Отправить отзыв"}
      </Button>
      <ConsentNote />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
