import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    requestsCount,
    newRequestsCount,
    reviewsCount,
    pendingReviewsCount,
    programsCount,
    recentVisits,
  ] = await Promise.all([
    prisma.request.count(),
    prisma.request.count({ where: { status: "NEW" } }),
    prisma.review.count(),
    prisma.review.count({ where: { status: "PENDING" } }),
    prisma.program.count(),
    prisma.visit.findMany({
      where: { createdAt: { gte: thirtyDaysAgo } },
      select: { id: true, createdAt: true, ipHash: true },
    }),
  ]);

  const visitsCount = new Set(recentVisits.map((v) => v.ipHash ?? v.id)).size;

  const dailyVisits: Record<string, number> = {};
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    dailyVisits[d.toISOString().split("T")[0]] = 0;
  }

  recentVisits.forEach((v) => {
    const key = v.createdAt.toISOString().split("T")[0];
    if (dailyVisits[key] !== undefined) dailyVisits[key]++;
  });

  return NextResponse.json({
    requestsCount,
    newRequestsCount,
    reviewsCount,
    pendingReviewsCount,
    programsCount,
    visitsCount,
    dailyVisits: Object.entries(dailyVisits).map(([date, count]) => ({ date, count })),
  });
}
