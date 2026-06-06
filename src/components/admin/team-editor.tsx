"use client";

import Image from "next/image";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { TeamMember } from "@/lib/default-data";

interface TeamEditorProps {
  team: TeamMember[];
  onChange: (team: TeamMember[]) => void;
}

const emptyMember = (): TeamMember => ({
  id: crypto.randomUUID(),
  name: "",
  role: "",
  image: "",
  order: 0,
});

export function TeamEditor({ team, onChange }: TeamEditorProps) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [form, setForm] = useState<TeamMember>(emptyMember());
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const sortedTeam = [...team].sort((a, b) => a.order - b.order);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyMember(), order: team.length + 1 });
    setPhotoFile(null);
    setUploadError("");
    setOpen(true);
  };

  const openEdit = (member: TeamMember) => {
    setEditing(member);
    setForm(member);
    setPhotoFile(null);
    setUploadError("");
    setOpen(true);
  };

  const uploadPhoto = async (): Promise<string | null> => {
    if (!photoFile) return form.image || null;

    setUploading(true);
    setUploadError("");

    const body = new FormData();
    body.append("file", photoFile);
    body.append("memberName", form.name || "member");
    if (form.image.startsWith("/uploads/team/")) {
      body.append("oldUrl", form.image);
    }

    const res = await fetch("/api/admin/team/upload", { method: "POST", body });
    const data = await res.json();
    setUploading(false);

    if (!res.ok) {
      setUploadError(data.error ?? "Не удалось загрузить фото");
      return null;
    }

    return data.url as string;
  };

  const save = async () => {
    const image = await uploadPhoto();
    if (photoFile && !image) return;

    const member: TeamMember = {
      ...form,
      image: image ?? form.image,
    };

    if (editing) {
      onChange(team.map((item) => (item.id === editing.id ? member : item)));
    } else {
      onChange([...team, member]);
    }

    setOpen(false);
    setPhotoFile(null);
    setUploadError("");
  };

  const remove = (id: string) => {
    onChange(team.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Наша команда</h3>
          <p className="text-sm text-muted-foreground">Фото, имя и должность сотрудников</p>
        </div>
        <Button type="button" variant="outline" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Добавить
        </Button>
      </div>

      {sortedTeam.length === 0 ? (
        <p className="text-sm text-muted-foreground">Команда пока не добавлена</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {sortedTeam.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-muted">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{member.name}</p>
                <p className="truncate text-sm text-muted-foreground">{member.role}</p>
              </div>
              <div className="flex gap-1">
                <Button type="button" variant="ghost" size="icon" onClick={() => openEdit(member)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => remove(member.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)}>
          <DialogHeader>
            <DialogTitle>{editing ? "Редактировать" : "Добавить"} сотрудника</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label>Имя</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <Label>Должность</Label>
              <Input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
            <div>
              <Label>Порядок</Label>
              <Input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              />
            </div>
            <div>
              <Label>Фото</Label>
              <Input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  setPhotoFile(e.target.files?.[0] ?? null);
                  setUploadError("");
                }}
              />
              {form.image && !photoFile && (
                <div className="mt-2 flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full bg-muted">
                    <Image src={form.image} alt={form.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <span className="text-xs text-muted-foreground">Текущее фото</span>
                </div>
              )}
              {uploadError && <p className="mt-1 text-xs text-destructive">{uploadError}</p>}
            </div>
            <div>
              <Label>Ссылка на фото (необязательно)</Label>
              <Input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/team/team-1.jpg"
                disabled={!!photoFile}
              />
            </div>
            <Button type="button" onClick={save} className="w-full" disabled={uploading}>
              {uploading ? "Загрузка фото..." : "Сохранить"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
