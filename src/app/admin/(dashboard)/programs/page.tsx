"use client";

import { useEffect, useState } from "react";
import { FileUp, Plus } from "lucide-react";
import { CrudTable } from "@/components/admin/crud-table";
import { FlashMessage } from "@/components/admin/flash-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PROGRAM_CATEGORIES } from "@/lib/constants";
import { fetchJson } from "@/lib/fetch-client";
import type { ProgramCategory } from "@prisma/client";

interface Program {
  id: string;
  name: string;
  description: string;
  version: string | null;
  category: ProgramCategory;
  icon: string;
  downloadUrl: string | null;
  officialUrl: string | null;
  order: number;
  isActive: boolean;
}

const empty: Omit<Program, "id"> = {
  name: "",
  description: "",
  version: "",
  category: "OTHER",
  icon: "package",
  downloadUrl: "",
  officialUrl: "",
  order: 0,
  isActive: true,
};

export default function AdminProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [links, setLinks] = useState<{ id: string; name: string; url: string; description: string | null; icon: string; order: number; isActive: boolean }[]>([]);
  const [open, setOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [editingLink, setEditingLink] = useState<typeof links[0] | null>(null);
  const [form, setForm] = useState(empty);
  const [exeFile, setExeFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [linkForm, setLinkForm] = useState<{ name: string; url: string; description: string | null; icon: string; order: number; isActive: boolean }>({ name: "", url: "", description: "", icon: "link", order: 0, isActive: true });
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const isLocalDownload = (url: string | null | undefined) =>
    !!url && url.startsWith("/uploads/programs/");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetchJson<Program[]>("/api/admin/programs"),
      fetchJson<typeof links>("/api/admin/useful-links"),
    ])
      .then(([programsData, linksData]) => {
        if (!cancelled) {
          setPrograms(programsData);
          setLinks(linksData);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить данные");
          setPrograms([]);
          setLinks([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const uploadExe = async (): Promise<string | null> => {
    if (!exeFile) return form.downloadUrl || null;

    setUploading(true);
    setUploadError("");

    const body = new FormData();
    body.append("file", exeFile);
    body.append("programName", form.name || "program");
    if (form.downloadUrl) body.append("oldUrl", form.downloadUrl);

    const res = await fetch("/api/admin/programs/upload", { method: "POST", body });
    const data = await res.json();

    setUploading(false);

    if (!res.ok) {
      setUploadError(data.error ?? "Не удалось загрузить файл");
      return null;
    }

    return data.url as string;
  };

  const saveProgram = async () => {
    const downloadUrl = await uploadExe();
    if (exeFile && !downloadUrl) return;

    const payload = {
      ...form,
      downloadUrl: downloadUrl ?? form.downloadUrl ?? "",
    };

    const url = editing ? `/api/admin/programs/${editing.id}` : "/api/admin/programs";
    try {
      await fetchJson(url, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setExeFile(null);
      setUploadError("");
      setOpen(false);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить программу");
    }
  };

  const saveLink = async () => {
    const url = editingLink ? `/api/admin/useful-links/${editingLink.id}` : "/api/admin/useful-links";
    try {
      await fetchJson(url, {
        method: editingLink ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(linkForm),
      });
      setLinkOpen(false);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось сохранить ссылку");
    }
  };

  return (
    <div className="space-y-12">
      <FlashMessage message={error} variant="error" />
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Программы</h1>
          <Button onClick={() => { setEditing(null); setForm(empty); setExeFile(null); setUploadError(""); setOpen(true); }}>
            <Plus className="h-4 w-4" /> Добавить
          </Button>
        </div>
        <CrudTable
          data={programs}
          columns={[
            { key: "name", label: "Название" },
            { key: "category", label: "Категория", render: (p) => PROGRAM_CATEGORIES[p.category] },
            { key: "version", label: "Версия" },
          ]}
          onEdit={(p) => { setEditing(p); setForm(p); setExeFile(null); setUploadError(""); setOpen(true); }}
          onDelete={async (id) => {
            try {
              await fetchJson(`/api/admin/programs/${id}`, { method: "DELETE" });
              setReloadKey((key) => key + 1);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Не удалось удалить программу");
            }
          }}
        />
      </div>

      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Полезные сервисы</h2>
          <Button variant="outline" onClick={() => { setEditingLink(null); setLinkForm({ name: "", url: "", description: "", icon: "link", order: 0, isActive: true }); setLinkOpen(true); }}>
            <Plus className="h-4 w-4" /> Добавить ссылку
          </Button>
        </div>
        <CrudTable
          data={links}
          columns={[
            { key: "name", label: "Название" },
            { key: "url", label: "URL" },
          ]}
          onEdit={(l) => { setEditingLink(l); setLinkForm({ ...l, description: l.description ?? "" }); setLinkOpen(true); }}
          onDelete={async (id) => {
            try {
              await fetchJson(`/api/admin/useful-links/${id}`, { method: "DELETE" });
              setReloadKey((key) => key + 1);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Не удалось удалить ссылку");
            }
          }}
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)}>
          <DialogHeader><DialogTitle>{editing ? "Редактировать" : "Добавить"} программу</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Название</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Описание</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><Label>Версия</Label><Input value={form.version ?? ""} onChange={(e) => setForm({ ...form, version: e.target.value })} /></div>
            <div>
              <Label>Категория</Label>
              <select className="flex h-10 w-full rounded-lg border border-input bg-card px-3 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ProgramCategory })}>
                {Object.entries(PROGRAM_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div>
              <Label>Файл установки (.exe)</Label>
              <div className="mt-1 flex items-center gap-3">
                <Input
                  type="file"
                  accept=".exe,application/x-msdownload"
                  onChange={(e) => {
                    setExeFile(e.target.files?.[0] ?? null);
                    setUploadError("");
                  }}
                />
                {exeFile && (
                  <span className="shrink-0 text-xs text-muted-foreground">{exeFile.name}</span>
                )}
              </div>
              {form.downloadUrl && isLocalDownload(form.downloadUrl) && !exeFile && (
                <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <FileUp className="h-3.5 w-3.5" />
                  Загружен: <a href={form.downloadUrl} className="text-primary underline" download>{form.downloadUrl.split("/").pop()}</a>
                </p>
              )}
              {uploadError && <p className="mt-1 text-xs text-destructive">{uploadError}</p>}
            </div>
            <div>
              <Label>Ссылка скачивания (внешняя, необязательно)</Label>
              <Input
                value={isLocalDownload(form.downloadUrl) ? "" : (form.downloadUrl ?? "")}
                onChange={(e) => setForm({ ...form, downloadUrl: e.target.value })}
                placeholder="https://example.com/setup.exe"
                disabled={!!exeFile}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Можно загрузить .exe файл выше или указать внешнюю ссылку
              </p>
            </div>
            <div><Label>Официальный сайт</Label><Input value={form.officialUrl ?? ""} onChange={(e) => setForm({ ...form, officialUrl: e.target.value })} /></div>
            <Button onClick={saveProgram} className="w-full" disabled={uploading}>
              {uploading ? "Загрузка файла..." : "Сохранить"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
        <DialogContent onClose={() => setLinkOpen(false)}>
          <DialogHeader><DialogTitle>{editingLink ? "Редактировать" : "Добавить"} ссылку</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Название</Label><Input value={linkForm.name} onChange={(e) => setLinkForm({ ...linkForm, name: e.target.value })} /></div>
            <div><Label>URL</Label><Input value={linkForm.url} onChange={(e) => setLinkForm({ ...linkForm, url: e.target.value })} /></div>
            <div><Label>Описание</Label><Input value={linkForm.description ?? ""} onChange={(e) => setLinkForm({ ...linkForm, description: e.target.value })} /></div>
            <Button onClick={saveLink} className="w-full">Сохранить</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
