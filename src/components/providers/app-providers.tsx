"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { CallbackProvider } from "@/components/forms/callback-provider";
import { CookieConsent } from "@/components/layout/cookie-consent";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <CallbackProvider>
        {children}
        <CookieConsent />
      </CallbackProvider>
    </ThemeProvider>
  );
}
