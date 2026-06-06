"use client";

import { CallbackProvider } from "@/components/forms/callback-provider";
import { CookieConsent } from "@/components/layout/cookie-consent";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <CallbackProvider>
      {children}
      <CookieConsent />
    </CallbackProvider>
  );
}
