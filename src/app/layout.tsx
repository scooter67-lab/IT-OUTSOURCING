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
    default: "ITSupport24 — IT-аутсорсинг и обслуживание компьютеров",
    template: "%s | ITSupport24",
  },
  description:
    "Профессиональный IT-аутсорсинг для бизнеса. Обслуживание компьютеров, серверов, сетей.",
  verification: {
    google: "EVvFzPX6Wh1tKSABtbzKdBuQfapENt8IkUpJ8owjJlk",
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
