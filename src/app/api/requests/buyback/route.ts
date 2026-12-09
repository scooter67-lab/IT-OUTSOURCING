import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyTelegram } from "@/lib/notify";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { buybackFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`buyback:${ip}`, 5, 15 * 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfter);

  try {
    const body = await request.json();
    const data = buybackFormSchema.parse(body);

    if (data.honeypot) {
      return NextResponse.json({ success: true });
    }

    const message = [
      `Тип: ${data.deviceType}`,
      `Модель: ${data.model}`,
      `Состояние: ${data.condition}`,
      `Количество: ${data.quantity} шт.`,
      data.description ? `Описание: ${data.description}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const created = await prisma.request.create({
      data: {
        type: "BUYBACK",
        name: data.name,
        phone: data.phone,
        message,
        status: "NEW",
      },
    });

    notifyTelegram(["💻 Новая заявка: выкуп техники", `Имя: ${data.name}`, `Телефон: ${data.phone}`, message], created.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Buyback request error:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
