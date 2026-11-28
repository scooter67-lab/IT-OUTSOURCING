import { NextResponse } from "next/server";
import { trackVisit } from "@/lib/data";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`visit:${ip}`, 60, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfter);

  try {
    const { path } = await request.json();
    if (!path || typeof path !== "string" || path.length > 500) {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 });
    }
    await trackVisit(path, request.headers, ip);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
