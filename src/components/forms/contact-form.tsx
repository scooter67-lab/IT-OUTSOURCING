"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { contactFormSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ConsentNote } from "@/components/forms/consent-note";
import type { z } from "zod";

type FormData = z.infer<typeof contactFormSchema>;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: FormData) => {
    setError("");
    const res = await fetch("/api/requests/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      sendGAEvent("event", "generate_lead", { form: "contact" });
      setSuccess(true);
      reset();
      return;
    }

    const body = await res.json().catch(() => ({}));
    setError(
      typeof body.error === "string"
        ? body.error
        : res.status === 429
          ? "Слишком много попыток. Попробуйте позже."
          : "Не удалось отправить заявку. Попробуйте позже.",
    );
  };

  if (success) {
    return (
      <div className="rounded-xl bg-emerald-500/10 p-6 text-center">
        <p className="font-medium text-emerald-600 dark:text-emerald-400">
          Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setSuccess(false)}>
          Отправить ещё
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <Label htmlFor="name">Имя *</Label>
          <Input id="name" {...register("name")} placeholder="Ваше имя" />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Телефон *</Label>
          <Input id="phone" {...register("phone")} placeholder="+7 (701) 027-52-86" />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} placeholder="email@company.ru" />
        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="message">Сообщение *</Label>
        <Textarea
          id="message"
          {...register("message")}
          placeholder="Опишите вашу задачу или вопрос"
          rows={compact ? 3 : 5}
        />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" variant="gradient" size={compact ? "lg" : "xl"} className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Отправить заявку"}
      </Button>
      <ConsentNote />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
