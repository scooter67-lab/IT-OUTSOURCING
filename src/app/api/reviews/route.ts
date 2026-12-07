import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyTelegram } from "@/lib/notify";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { publicReviewFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`review:${ip}`, 3, 60 * 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfter);

  try {
    const body = await request.json();
    const data = publicReviewFormSchema.parse(body);

    if (data.honeypot) {
      return NextResponse.json({ success: true });
    }

    const review = await prisma.review.create({
      data: {
        clientName: data.clientName,
        company: data.company || null,
        text: data.text,
        rating: data.rating,
        status: "PENDING",
      },
    });

    notifyTelegram([
      `⭐ Новый отзыв на модерации (${data.rating}/5)`,
      `От: ${data.clientName}${data.company ? `, ${data.company}` : ""}`,
      data.text,
    ]);

    return NextResponse.json({ success: true, id: review.id }, { status: 201 });
  } catch (error) {
    console.error("Review submission error:", error);
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }
}
