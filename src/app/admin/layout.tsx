export const metadata = {
  title: "Админ-панель",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark flex min-h-screen flex-1 flex-col bg-background text-foreground [color-scheme:dark]">
      {children}
    </div>
  );
}
