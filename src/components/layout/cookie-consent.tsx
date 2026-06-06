"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const COOKIE_KEY = "it-outsourcing-cookie-consent";
const CONSENT_EVENT = "cookie-consent-change";

function getConsent() {
  return localStorage.getItem(COOKIE_KEY);
}

function subscribe(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CONSENT_EVENT, handler);
  };
}

function persistConsent(value: string) {
  localStorage.setItem(COOKIE_KEY, value);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getConsent, () => "server");
  const visible = consent === null;

  const accept = () => persistConsent("accepted");
  const dismiss = () => persistConsent("dismissed");

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-xl border border-border bg-card p-4 shadow-2xl md:left-auto md:right-6">
      <p className="text-sm text-muted-foreground">
        Мы используем cookies для улучшения работы сайта. Продолжая использовать сайт, вы
        соглашаетесь с{" "}
        <Link href="/privacy" className="text-primary underline">
          политикой конфиденциальности
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={accept}>
          Принять
        </Button>
        <Button size="sm" variant="outline" onClick={dismiss}>
          Закрыть
        </Button>
      </div>
    </div>
  );
}
