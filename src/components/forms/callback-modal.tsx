"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { callbackFormSchema } from "@/lib/validations";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ConsentNote } from "@/components/forms/consent-note";
import type { z } from "zod";

type FormData = z.infer<typeof callbackFormSchema>;

export function CallbackModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(callbackFormSchema),
  });

  const onSubmit = async (data: FormData) => {
    setError("");
    const res = await fetch("/api/requests/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      sendGAEvent("event", "generate_lead", { form: "callback" });
      setSuccess(true);
      reset();
      setTimeout(() => {
        setSuccess(false);
        onOpenChange(false);
      }, 2000);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Заказать обратный звонок</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Оставьте контакты — мы перезвоним в течение 15 минут
          </p>
        </DialogHeader>

        {success ? (
          <div className="rounded-lg bg-emerald-500/10 p-4 text-center text-emerald-600 dark:text-emerald-400">
            Заявка отправлена! Мы скоро свяжемся с вами.
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
            <div>
              <Label htmlFor="cb-name">Имя *</Label>
              <Input id="cb-name" {...register("name")} placeholder="Ваше имя" />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="cb-phone">Телефон *</Label>
              <Input id="cb-phone" {...register("phone")} placeholder="+7 (701) 027-52-86" />
              {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
            </div>
            <div>
              <Label htmlFor="cb-comment">Комментарий</Label>
              <Textarea id="cb-comment" {...register("comment")} placeholder="Кратко опишите задачу" />
            </div>
            <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Отправить"}
            </Button>
            <ConsentNote />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
