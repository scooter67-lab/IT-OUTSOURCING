"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CrudTable } from "@/components/admin/crud-table";
import { FlashMessage } from "@/components/admin/flash-message";
import { fetchJson } from "@/lib/fetch-client";

interface SeoMeta {
  id: string;
  path: string;
  title: string;
  description: string;
  keywords: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  canonicalUrl: string | null;
  noIndex: boolean;
}

const empty: Omit<SeoMeta, "id"> = {
  path: "/",
  title: "",
  description: "",
  keywords: "",
  ogTitle: "",
  ogDescription: "",
  canonicalUrl: "",
  noIndex: false,
};

const DEFAULT_PATHS = ["/", "/about", "/services", "/programs", "/reviews", "/contacts", "/privacy", "/terms"];

export default function AdminSeoPage() {
  const [seoList, setSeoList] = useState<SeoMeta[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    fetchJson<SeoMeta[]>("/api/admin/seo")
      .then((data) => {
        if (!cancelled) {
          setSeoList(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить SEO");
          setSeoList([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const save = async () => {
    try {
      await fetchJson("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setOpen(false);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить SEO");
    }
  };

  return (
    <div>
      <FlashMessage message={error} variant="error" />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">SEO</h1>
        <Button onClick={() => { setForm(empty); setOpen(true); }}>
          <Plus className="h-4 w-4" /> Добавить / Редактировать
        </Button>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        Страницы: {DEFAULT_PATHS.join(", ")}
      </p>

      <CrudTable
        data={seoList}
        columns={[
          { key: "path", label: "URL" },
          { key: "title", label: "Title" },
        ]}
        onEdit={(s) => { setForm(s); setOpen(true); }}
        onDelete={() => {}}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)} className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>SEO настройки</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Путь (URL)</Label>
              <select className="flex h-10 w-full rounded-lg border border-input bg-card px-3 text-sm" value={form.path} onChange={(e) => setForm({ ...form, path: e.target.value })}>
                {DEFAULT_PATHS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div><Label>Meta Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><Label>Meta Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><Label>Keywords</Label><Input value={form.keywords ?? ""} onChange={(e) => setForm({ ...form, keywords: e.target.value })} /></div>
            <div><Label>OG Title</Label><Input value={form.ogTitle ?? ""} onChange={(e) => setForm({ ...form, ogTitle: e.target.value })} /></div>
            <div><Label>OG Description</Label><Textarea value={form.ogDescription ?? ""} onChange={(e) => setForm({ ...form, ogDescription: e.target.value })} /></div>
            <div><Label>Canonical URL</Label><Input value={form.canonicalUrl ?? ""} onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })} /></div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={form.noIndex} onChange={(e) => setForm({ ...form, noIndex: e.target.checked })} id="noindex" />
              <Label htmlFor="noindex">No Index</Label>
            </div>
            <Button onClick={() => void save()} className="w-full">Сохранить</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
