"use client";

import { useEffect, useState } from "react";
import { FlashMessage } from "@/components/admin/flash-message";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { REQUEST_STATUS_LABELS } from "@/lib/constants";
import { fetchJson } from "@/lib/fetch-client";
import { formatDate } from "@/lib/utils";

interface Request {
  id: string;
  type: "CONTACT" | "CALLBACK" | "CONSULTATION" | "BUYBACK";
  name: string;
  phone: string | null;
  email: string | null;
  message: string | null;
  comment: string | null;
  status: "NEW" | "IN_PROGRESS" | "COMPLETED";
  assignedTo: string | null;
  createdAt: string;
}

const TYPE_LABELS = {
  CONTACT: "Обратная связь",
  CALLBACK: "Обратный звонок",
  CONSULTATION: "Консультация",
  BUYBACK: "Выкуп техники",
};

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams();
    if (statusFilter) params.set("status", statusFilter);
    if (typeFilter) params.set("type", typeFilter);
    if (search) params.set("search", search);

    fetchJson<Request[]>(`/api/admin/requests?${params}`)
      .then((data) => {
        if (!cancelled) {
          setRequests(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить заявки");
          setRequests([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [statusFilter, typeFilter, search, reloadKey]);

  const updateStatus = async (id: string, status: Request["status"]) => {
    try {
      await fetchJson(`/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось обновить статус");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Заявки</h1>
      <FlashMessage message={error} variant="error" />

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          placeholder="Поиск по имени, телефону, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <select className="h-10 rounded-lg border border-input bg-card px-3 text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Все статусы</option>
          {Object.entries(REQUEST_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="h-10 rounded-lg border border-input bg-card px-3 text-sm" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">Все типы</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button type="button" onClick={() => setReloadKey((key) => key + 1)} className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">Найти</button>
      </div>

      <div className="space-y-4">
        {requests.map((req) => (
          <div key={req.id} className="rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{req.name}</span>
                <Badge variant="secondary">{TYPE_LABELS[req.type]}</Badge>
                <Badge variant={req.status === "NEW" ? "warning" : req.status === "COMPLETED" ? "success" : "default"}>
                  {REQUEST_STATUS_LABELS[req.status]}
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground">{formatDate(req.createdAt)}</span>
            </div>
            {req.phone && <p className="text-sm">Тел: {req.phone}</p>}
            {req.email && <p className="text-sm">Email: {req.email}</p>}
            {req.assignedTo && <p className="text-sm">Взял в работу: {req.assignedTo}</p>}
            {(req.message || req.comment) && (
              <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{req.message || req.comment}</p>
            )}
            <div className="mt-3 flex gap-2">
              {(["NEW", "IN_PROGRESS", "COMPLETED"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void updateStatus(req.id, s)}
                  className={`rounded-md px-3 py-1 text-xs ${req.status === s ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  {REQUEST_STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
        ))}
        {requests.length === 0 && !error && <p className="text-center text-muted-foreground">Заявок нет</p>}
      </div>
    </div>
  );
}
