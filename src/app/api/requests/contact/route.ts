import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyTelegram } from "@/lib/notify";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`contact:${ip}`, 5, 15 * 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfter);

  try {
    const body = await request.json();
    const data = contactFormSchema.parse(body);

    if (data.honeypot) {
      return NextResponse.json({ success: true });
    }

    const created = await prisma.request.create({
      data: {
        type: "CONTACT",
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        message: data.message,
        status: "NEW",
      },
    });

    notifyTelegram([
      "📩 Новая заявка: обратная связь",
      `Имя: ${data.name}`,
      `Телефон: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      `Сообщение: ${data.message}`,
    ], created.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact request error:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
