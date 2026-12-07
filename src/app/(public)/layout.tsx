import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@wrksz/themes/next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AppProviders } from "@/components/providers/app-providers";
import { VisitTracker } from "@/components/analytics/visit-tracker";
import { getActiveServices, getSiteSettings } from "@/lib/data";
import { localBusinessSchema } from "@/lib/seo";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services] = await Promise.all([getSiteSettings(), getActiveServices()]);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <GoogleAnalytics gaId="G-BBDY5S9TV5" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema(settings)) }}
      />
      <AppProviders>
        <VisitTracker />
        <Header
          phone={settings.phone}
          services={services.map(({ title, slug }) => ({ title, slug }))}
        />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
      </AppProviders>
    </ThemeProvider>
  );
}
