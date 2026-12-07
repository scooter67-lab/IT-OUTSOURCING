import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "IT-аутсорсинг и обслуживание компьютеров в Алматы | ITSupport24",
    template: "%s | ITSupport24",
  },
  description:
    "IT-аутсорсинг для бизнеса и компьютерная помощь для дома в Алматы: обслуживание ПК, серверов и сетей.",
  verification: {
    google: "EVvFzPX6Wh1tKSABtbzKdBuQfapENt8IkUpJ8owjJlk",
    // код из Яндекс.Вебмастера; задаётся в .env на сервере (нужен на этапе сборки)
    ...(process.env.YANDEX_VERIFICATION ? { yandex: process.env.YANDEX_VERIFICATION } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning data-scroll-behavior="smooth" className={`${inter.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
