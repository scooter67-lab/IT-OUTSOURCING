"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { CrudTable } from "@/components/admin/crud-table";
import { FlashMessage } from "@/components/admin/flash-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { REVIEW_STATUS_LABELS } from "@/lib/constants";
import { fetchJson } from "@/lib/fetch-client";
import { StarRating } from "@/components/shared/star-rating";

interface Review {
  id: string;
  clientName: string;
  company: string | null;
  text: string;
  rating: number;
  photoUrl: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

const empty: Omit<Review, "id"> = {
  clientName: "",
  company: "",
  text: "",
  rating: 5,
  photoUrl: "",
  status: "PENDING",
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Review | null>(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const q = filter ? `?status=${filter}` : "";

    fetchJson<Review[]>(`/api/admin/reviews${q}`)
      .then((data) => {
        if (!cancelled) {
          setReviews(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить отзывы");
          setReviews([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filter, reloadKey]);

  const save = async () => {
    try {
      const url = editing ? `/api/admin/reviews/${editing.id}` : "/api/admin/reviews";
      await fetchJson(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setOpen(false);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить отзыв");
    }
  };

  return (
    <div>
      <FlashMessage message={error} variant="error" />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Отзывы</h1>
        <div className="flex gap-2">
          <select className="h-10 rounded-lg border border-input bg-card px-3 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">Все</option>
            <option value="PENDING">На модерации</option>
            <option value="APPROVED">Одобренные</option>
            <option value="REJECTED">Отклонённые</option>
          </select>
          <Button onClick={() => { setEditing(null); setForm(empty); setOpen(true); }}>
            <Plus className="h-4 w-4" /> Добавить
          </Button>
        </div>
      </div>

      <CrudTable
        data={reviews}
        columns={[
          { key: "clientName", label: "Клиент" },
          { key: "company", label: "Компания" },
          { key: "rating", label: "Рейтинг", render: (r) => <StarRating rating={r.rating} /> },
          { key: "status", label: "Статус", render: (r) => (
            <Badge variant={r.status === "APPROVED" ? "success" : r.status === "REJECTED" ? "destructive" : "warning"}>
              {REVIEW_STATUS_LABELS[r.status]}
            </Badge>
          )},
        ]}
        onEdit={(r) => { setEditing(r); setForm(r); setOpen(true); }}
        onDelete={async (id) => {
          try {
            await fetchJson(`/api/admin/reviews/${id}`, { method: "DELETE" });
            setReloadKey((key) => key + 1);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Не удалось удалить отзыв");
          }
        }}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)}>
          <DialogHeader><DialogTitle>{editing ? "Редактировать" : "Добавить"} отзыв</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Имя клиента</Label><Input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} /></div>
            <div><Label>Компания</Label><Input value={form.company ?? ""} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
            <div><Label>Текст</Label><Textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} /></div>
            <div><Label>Рейтинг (1-5)</Label><Input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })} /></div>
            <div><Label>Фото URL</Label><Input value={form.photoUrl ?? ""} onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} /></div>
            <div>
              <Label>Статус</Label>
              <select className="flex h-10 w-full rounded-lg border border-input bg-card px-3 text-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Review["status"] })}>
                {Object.entries(REVIEW_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <Button onClick={() => void save()} className="w-full">Сохранить</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
