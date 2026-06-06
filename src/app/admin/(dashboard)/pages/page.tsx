"use client";

import { useEffect, useState } from "react";
import { FlashMessage } from "@/components/admin/flash-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TeamEditor } from "@/components/admin/team-editor";
import { DEFAULT_ABOUT_CONTENT, DEFAULT_TEAM, type TeamMember } from "@/lib/default-data";
import { fetchJson } from "@/lib/fetch-client";

type PageKey = "HOME" | "ABOUT" | "CONTACTS";

const PAGE_LABELS: Record<PageKey, string> = {
  HOME: "Главная",
  ABOUT: "О компании",
  CONTACTS: "Контакты",
};

export default function AdminPagesPage() {
  const [activePage, setActivePage] = useState<PageKey>("HOME");
  const [content, setContent] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageVariant, setMessageVariant] = useState<"success" | "error">("success");

  useEffect(() => {
    fetchJson<{ pageKey: PageKey; content: Record<string, unknown> }[]>("/api/admin/pages")
      .then((pages) => {
        const page = pages.find((p) => p.pageKey === activePage);
        const pageContent = page?.content ?? {};

        if (activePage === "ABOUT" && !Array.isArray(pageContent.team)) {
          pageContent.team = DEFAULT_TEAM;
        }

        setContent(pageContent);
      })
      .catch(() => {
        setMessageVariant("error");
        setMessage("Не удалось загрузить содержимое страницы");
        if (activePage === "ABOUT") {
          setContent(DEFAULT_ABOUT_CONTENT);
        } else {
          setContent({});
        }
      });
  }, [activePage]);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await fetchJson("/api/admin/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageKey: activePage, content }),
      });
      setMessageVariant("success");
      setMessage("Страница сохранена");
    } catch (err) {
      setMessageVariant("error");
      setMessage(err instanceof Error ? err.message : "Не удалось сохранить страницу");
    } finally {
      setSaving(false);
    }
  };

  const fields: Record<PageKey, { key: string; label: string; type?: "textarea" }[]> = {
    HOME: [
      { key: "heroTitle", label: "Заголовок Hero" },
      { key: "heroSubtitle", label: "Подзаголовок Hero", type: "textarea" },
    ],
    ABOUT: [
      { key: "history", label: "История компании", type: "textarea" },
      { key: "mission", label: "Миссия", type: "textarea" },
      { key: "trust", label: "Почему нам доверяют", type: "textarea" },
    ],
    CONTACTS: [
      { key: "extraInfo", label: "Дополнительная информация", type: "textarea" },
    ],
  };

  const team = Array.isArray(content.team) ? (content.team as TeamMember[]) : DEFAULT_TEAM;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Управление страницами</h1>
      <FlashMessage message={message} variant={messageVariant} />

      <div className="mb-6 flex gap-2">
        {(Object.keys(PAGE_LABELS) as PageKey[]).map((key) => (
          <Button
            key={key}
            variant={activePage === key ? "default" : "outline"}
            onClick={() => setActivePage(key)}
          >
            {PAGE_LABELS[key]}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{PAGE_LABELS[activePage]}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {fields[activePage].map((field) => (
            <div key={field.key}>
              <Label>{field.label}</Label>
              {field.type === "textarea" ? (
                <Textarea
                  value={String(content[field.key] ?? "")}
                  onChange={(e) => setContent({ ...content, [field.key]: e.target.value })}
                  rows={4}
                />
              ) : (
                <Input
                  value={String(content[field.key] ?? "")}
                  onChange={(e) => setContent({ ...content, [field.key]: e.target.value })}
                />
              )}
            </div>
          ))}

          {activePage === "ABOUT" && (
            <TeamEditor
              team={team}
              onChange={(nextTeam) => setContent({ ...content, team: nextTeam })}
            />
          )}

          <Button onClick={() => void save()} disabled={saving}>
            {saving ? "Сохранение..." : "Сохранить"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
