import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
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

    await prisma.request.create({
      data: {
        type: "CONTACT",
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        message: data.message,
        status: "NEW",
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact request error:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
