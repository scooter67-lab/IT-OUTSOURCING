import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyTelegram } from "@/lib/notify";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { callbackFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`callback:${ip}`, 5, 15 * 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfter);

  try {
    const body = await request.json();
    const data = callbackFormSchema.parse(body);

    if (data.honeypot) {
      return NextResponse.json({ success: true });
    }

    const created = await prisma.request.create({
      data: {
        type: "CALLBACK",
        name: data.name,
        phone: data.phone,
        comment: data.comment,
        status: "NEW",
      },
    });

    notifyTelegram([
      "📞 Новая заявка: обратный звонок",
      `Имя: ${data.name}`,
      `Телефон: ${data.phone}`,
      data.comment && `Комментарий: ${data.comment}`,
    ], created.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Callback request error:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
