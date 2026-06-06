import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-6xl font-bold text-primary">404</h1>
      <h2 className="mb-4 text-2xl font-semibold">Страница не найдена</h2>
      <p className="mb-8 text-muted-foreground">
        Запрашиваемая страница не существует или была перемещена.
      </p>
      <Link href="/">
        <Button>На главную</Button>
      </Link>
    </div>
  );
}
