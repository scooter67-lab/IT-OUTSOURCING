import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Укажите корректный телефон"),
  email: z.string().email("Укажите корректный email").optional().or(z.literal("")),
  message: z.string().min(10, "Сообщение должно содержать минимум 10 символов"),
  honeypot: z.string().max(0).optional(),
});

export const callbackFormSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Укажите корректный телефон"),
  comment: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export const consultationFormSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export const publicReviewFormSchema = z.object({
  clientName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  company: z.string().optional(),
  text: z.string().min(20, "Отзыв должен содержать минимум 20 символов"),
  rating: z.number().int().min(1, "Выберите оценку").max(5),
  honeypot: z.string().max(0).optional(),
});

export const serviceSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  shortDesc: z.string().min(10),
  description: z.string().min(20),
  benefits: z.array(z.string()).min(1),
  price: z.string().default("По запросу"),
  icon: z.string().default("server"),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const programSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  version: z.string().optional(),
  category: z.enum([
    "REMOTE_ACCESS",
    "DIAGNOSTICS",
    "ANTIVIRUS",
    "NETWORK",
    "BROWSER",
    "OFFICE",
    "DRIVERS",
    "OTHER",
  ]),
  icon: z.string().default("package"),
  downloadUrl: z
    .string()
    .refine(
      (v) =>
        v === "" ||
        /^https?:\/\/.+/.test(v) ||
        /^\/uploads\/programs\/[^/]+\.exe$/i.test(v),
      "Некорректная ссылка для скачивания",
    )
    .optional()
    .or(z.literal("")),
  officialUrl: z.string().url().optional().or(z.literal("")),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const reviewSchema = z.object({
  clientName: z.string().min(2),
  company: z.string().optional(),
  text: z.string().min(20),
  rating: z.number().int().min(1).max(5),
  photoUrl: z.string().optional(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).default("PENDING"),
});

export const seoSchema = z.object({
  path: z.string().min(1),
  title: z.string().min(10),
  description: z.string().min(30),
  keywords: z.string().optional(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  canonicalUrl: z.string().optional(),
  noIndex: z.boolean().default(false),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
