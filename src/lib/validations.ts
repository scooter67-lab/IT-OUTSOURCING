import { z } from "zod";
import { BUYBACK_CONDITIONS, BUYBACK_DEVICE_TYPES } from "@/lib/constants";

export const buybackFormSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа").max(100),
  phone: z.string().min(10, "Укажите корректный телефон").max(30),
  deviceType: z.enum(BUYBACK_DEVICE_TYPES, "Выберите тип техники"),
  model: z.string().min(2, "Укажите производителя и модель").max(200),
  condition: z.enum(BUYBACK_CONDITIONS, "Выберите состояние"),
  quantity: z.number("Укажите количество").int("Целое число").min(1, "Минимум 1").max(10000),
  description: z.string().max(3000).optional(),
  honeypot: z.string().max(0).optional(),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа").max(100),
  phone: z.string().min(10, "Укажите корректный телефон").max(30),
  email: z.string().email("Укажите корректный email").max(254).optional().or(z.literal("")),
  message: z.string().min(10, "Сообщение должно содержать минимум 10 символов").max(5000),
  honeypot: z.string().max(0).optional(),
});

export const callbackFormSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа").max(100),
  phone: z.string().min(10, "Укажите корректный телефон").max(30),
  comment: z.string().max(1000).optional(),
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
  clientName: z.string().min(2, "Имя должно содержать минимум 2 символа").max(100),
  company: z.string().max(200).optional(),
  text: z.string().min(20, "Отзыв должен содержать минимум 20 символов").max(5000),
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
  hidePrice: z.boolean().default(true),
  icon: z.string().default("server"),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const programSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  version: z.string().nullable().optional(),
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
  officialUrl: z.string().url().nullable().optional().or(z.literal("")),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const reviewSchema = z.object({
  clientName: z.string().min(2),
  company: z.string().nullable().optional(),
  text: z.string().min(20),
  rating: z.number().int().min(1).max(5),
  photoUrl: z.string().nullable().optional(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).default("PENDING"),
});

export const seoSchema = z.object({
  path: z.string().min(1),
  title: z.string().min(10),
  description: z.string().min(30),
  keywords: z.string().nullable().optional(),
  ogTitle: z.string().nullable().optional(),
  ogDescription: z.string().nullable().optional(),
  ogImage: z.string().nullable().optional(),
  canonicalUrl: z.string().nullable().optional(),
  noIndex: z.boolean().default(false),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
