"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { buybackFormSchema } from "@/lib/validations";
import { BUYBACK_CONDITIONS, BUYBACK_DEVICE_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ConsentNote } from "@/components/forms/consent-note";
import type { z } from "zod";

type FormData = z.infer<typeof buybackFormSchema>;

const selectClass =
  "flex h-11 w-full rounded-xl border border-input bg-card px-4 py-2 text-sm transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-[#040e20]/70";

export function BuybackForm() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(buybackFormSchema),
    defaultValues: { quantity: 1 },
  });

  const onSubmit = async (data: FormData) => {
    setError("");
    const res = await fetch("/api/requests/buyback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      sendGAEvent("event", "generate_lead", { form: "buyback" });
      setSuccess(true);
      reset();
      return;
    }

    setError(
      res.status === 429
        ? "Слишком много попыток. Попробуйте позже."
        : "Не удалось отправить заявку. Попробуйте позже.",
    );
  };

  if (success) {
    return (
      <div className="rounded-xl bg-emerald-500/10 p-6 text-center">
        <p className="font-medium text-emerald-600 dark:text-emerald-400">
          Спасибо! Заявка на оценку отправлена. Мы свяжемся с вами и назовём цену.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setSuccess(false)}>
          Оценить ещё
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="bb-deviceType">Тип техники *</Label>
          <select id="bb-deviceType" className={selectClass} defaultValue="" {...register("deviceType")}>
            <option value="" disabled>
              Выберите
            </option>
            {BUYBACK_DEVICE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.deviceType && <p className="mt-1 text-xs text-destructive">{errors.deviceType.message}</p>}
        </div>
        <div>
          <Label htmlFor="bb-condition">Состояние *</Label>
          <select id="bb-condition" className={selectClass} defaultValue="" {...register("condition")}>
            <option value="" disabled>
              Выберите
            </option>
            {BUYBACK_CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.condition && <p className="mt-1 text-xs text-destructive">{errors.condition.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
        <div>
          <Label htmlFor="bb-model">Производитель и модель *</Label>
          <Input id="bb-model" {...register("model")} placeholder="Например: Lenovo ThinkPad T14 Gen 2, i5, 16 ГБ" />
          {errors.model && <p className="mt-1 text-xs text-destructive">{errors.model.message}</p>}
        </div>
        <div>
          <Label htmlFor="bb-quantity">Кол-во, шт. *</Label>
          <Input id="bb-quantity" type="number" min={1} {...register("quantity", { valueAsNumber: true })} />
          {errors.quantity && <p className="mt-1 text-xs text-destructive">{errors.quantity.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="bb-description">Комментарий</Label>
        <Textarea
          id="bb-description"
          {...register("description")}
          placeholder="Комплектация, год покупки, дефекты, наличие зарядки и коробки"
          rows={3}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="bb-name">Имя *</Label>
          <Input id="bb-name" {...register("name")} placeholder="Ваше имя или компания" />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="bb-phone">Телефон *</Label>
          <Input id="bb-phone" {...register("phone")} placeholder="+7 (701) 027-52-86" />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>
      <Button type="submit" variant="gradient" size="xl" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Получить оценку"}
      </Button>
      <ConsentNote />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
