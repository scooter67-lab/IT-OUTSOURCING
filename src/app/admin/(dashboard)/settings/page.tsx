"use client";

import { useEffect, useState } from "react";
import { profileLabels } from "@/lib/profiles";
import { FlashMessage } from "@/components/admin/flash-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchJson } from "@/lib/fetch-client";

interface Settings {
  socialLinks?: Record<string, string> | null;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string | null;
  telegram: string | null;
  workSchedule: string;
  mapEmbedUrl: string | null;
  mapLatitude: number | null;
  mapLongitude: number | null;
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<Settings>({
    companyName: "",
    phone: "",
    email: "",
    address: "",
    whatsapp: "",
    telegram: "",
    workSchedule: "",
    mapEmbedUrl: "",
    mapLatitude: 43.2294452,
    mapLongitude: 76.9252649,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageVariant, setMessageVariant] = useState<"success" | "error">("success");

  useEffect(() => {
    fetchJson<Settings>("/api/admin/settings")
      .then((settings) => { if (settings) setForm(settings); })
      .catch(() => {
        setMessageVariant("error");
        setMessage("Не удалось загрузить настройки");
      });
  }, []);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await fetchJson("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setMessageVariant("success");
      setMessage("Настройки сохранены");
    } catch (err) {
      setMessageVariant("error");
      setMessage(err instanceof Error ? err.message : "Не удалось сохранить настройки");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Настройки сайта</h1>
      <FlashMessage message={message} variant={messageVariant} />
      <Card>
        <CardHeader><CardTitle>Контактная информация</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div><Label>Название компании</Label><Input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} /></div>
          <div><Label>Телефон</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><Label>WhatsApp</Label><Input value={form.whatsapp ?? ""} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} /></div>
          <div><Label>Telegram</Label><Input value={form.telegram ?? ""} onChange={(e) => setForm({ ...form, telegram: e.target.value })} /></div>
          <div><Label>График работы</Label><Input value={form.workSchedule} onChange={(e) => setForm({ ...form, workSchedule: e.target.value })} /></div>
          <div className="sm:col-span-2"><Label>Адрес</Label><Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
          <div className="sm:col-span-2"><Label>URL карты (iframe embed)</Label><Input value={form.mapEmbedUrl ?? ""} onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })} /></div>
          <div><Label>Широта</Label><Input type="number" step="any" value={form.mapLatitude ?? ""} onChange={(e) => setForm({ ...form, mapLatitude: +e.target.value })} /></div>
          <div><Label>Долгота</Label><Input type="number" step="any" value={form.mapLongitude ?? ""} onChange={(e) => setForm({ ...form, mapLongitude: +e.target.value })} /></div>
          <h2 className="sm:col-span-2 font-semibold">Подтверждённые карточки компании</h2>
          {Object.entries(profileLabels).map(([key, label]) => (
            <div key={key}>
              <Label htmlFor={key}>{label}</Label>
              <Input id={key} type="url" placeholder="https://…" value={form.socialLinks?.[key] ?? ""}
                onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, [key]: e.target.value } })} />
            </div>
          ))}
          <div className="sm:col-span-2">
            <Button onClick={() => void save()} disabled={saving}>{saving ? "Сохранение..." : "Сохранить"}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
