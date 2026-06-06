"use client";

import { useEffect, useState } from "react";
import { Inbox, MessageSquare, Package, Eye } from "lucide-react";
import { FlashMessage } from "@/components/admin/flash-message";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchJson } from "@/lib/fetch-client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DashboardData {
  requestsCount: number;
  newRequestsCount: number;
  reviewsCount: number;
  pendingReviewsCount: number;
  programsCount: number;
  visitsCount: number;
  dailyVisits: { date: string; count: number }[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJson<DashboardData>("/api/admin/dashboard")
      .then(setData)
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Не удалось загрузить статистику");
      });
  }, []);

  const stats = [
    { label: "Всего заявок", value: data?.requestsCount ?? 0, icon: Inbox, sub: `${data?.newRequestsCount ?? 0} новых` },
    { label: "Отзывы", value: data?.reviewsCount ?? 0, icon: MessageSquare, sub: `${data?.pendingReviewsCount ?? 0} на модерации` },
    { label: "Программы", value: data?.programsCount ?? 0, icon: Package, sub: "в каталоге" },
    { label: "Посещения (30 дн.)", value: data?.visitsCount ?? 0, icon: Eye, sub: "уникальных посетителей" },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <FlashMessage message={error} variant="error" />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.sub}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Статистика посещений</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            {data?.dailyVisits && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.dailyVisits}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(v) => v.slice(5)}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
