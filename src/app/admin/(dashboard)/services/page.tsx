"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { CrudTable } from "@/components/admin/crud-table";
import { FlashMessage } from "@/components/admin/flash-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { fetchJson } from "@/lib/fetch-client";
import { slugify } from "@/lib/utils";

interface Service {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  benefits: string[];
  price: string;
  hidePrice: boolean;
  icon: string;
  order: number;
  isActive: boolean;
}

const empty: Omit<Service, "id"> = {
  slug: "",
  title: "",
  shortDesc: "",
  description: "",
  benefits: [],
  price: "По запросу",
  hidePrice: true,
  icon: "server",
  order: 0,
  isActive: true,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState(empty);
  const [benefitsText, setBenefitsText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    fetchJson<Service[]>("/api/admin/services")
      .then((data) => {
        if (!cancelled) {
          setServices(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить услуги");
          setServices([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setBenefitsText("");
    setOpen(true);
  };

  const openEdit = (s: Service) => {
    setEditing(s);
    setForm(s);
    setBenefitsText(s.benefits.join("\n"));
    setOpen(true);
  };

  const save = async () => {
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title),
      benefits: benefitsText.split("\n").filter(Boolean),
    };

    const url = editing ? `/api/admin/services/${editing.id}` : "/api/admin/services";
    try {
      await fetchJson(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setOpen(false);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить услугу");
    }
  };

  const remove = async (id: string) => {
    try {
      await fetchJson(`/api/admin/services/${id}`, { method: "DELETE" });
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить услугу");
    }
  };

  return (
    <div>
      <FlashMessage message={error} variant="error" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Услуги</h1>
        <Button onClick={openCreate}><Plus className="h-4 w-4" /> Добавить</Button>
      </div>

      <CrudTable
        data={services}
        columns={[
          { key: "title", label: "Название" },
          { key: "price", label: "Стоимость", render: (s) => (
            <span className={s.hidePrice ? "text-muted-foreground" : undefined}>
              {s.price}{s.hidePrice && " (не публикуется)"}
            </span>
          )},
          { key: "isActive", label: "Статус", render: (s) => (
            <Badge variant={s.isActive ? "success" : "secondary"}>
              {s.isActive ? "Активна" : "Скрыта"}
            </Badge>
          )},
        ]}
        onEdit={openEdit}
        onDelete={remove}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)} className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Редактировать" : "Добавить"} услугу</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div><Label>Название</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><Label>Slug (URL)</Label><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto из названия" /></div>
            <p className="text-sm text-muted-foreground">
              Используйте строчные латинские буквы, цифры и дефисы. При смене адреса старые ссылки сохранятся и будут вести на новый адрес.
            </p>
            <div><Label>Краткое описание</Label><Input value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })} /></div>
            <div><Label>Описание</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} /></div>
            <div><Label>Преимущества (по одному на строку)</Label><Textarea value={benefitsText} onChange={(e) => setBenefitsText(e.target.value)} rows={4} /></div>
            <div><Label>Стоимость</Label><Input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={form.hidePrice} onChange={(e) => setForm({ ...form, hidePrice: e.target.checked })} id="hidePrice" />
              <Label htmlFor="hidePrice">Не публиковать цену (на сайте будет «Цена по запросу»)</Label>
            </div>
            <div><Label>Иконка</Label><Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></div>
            <div className="flex gap-4">
              <div><Label>Порядок</Label><Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: +e.target.value })} /></div>
              <div className="flex items-end gap-2 pb-2">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} id="active" />
                <Label htmlFor="active">Активна</Label>
              </div>
            </div>
            <Button onClick={() => void save()} className="w-full">Сохранить</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
