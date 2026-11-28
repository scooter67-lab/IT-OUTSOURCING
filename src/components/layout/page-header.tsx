import { Breadcrumbs } from "@/components/layout/breadcrumbs";

interface PageHeaderProps {
  breadcrumbs: { label: string; href?: string }[];
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

/** Top band of inner pages: breadcrumbs, display heading and lead text over a soft tech backdrop. */
export function PageHeader({ breadcrumbs, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute -right-32 -top-40 h-96 w-[36rem] rounded-full bg-[#087cff]/20 blur-3xl" />
        <div className="absolute -left-20 top-10 h-60 w-80 rounded-full bg-[#00c8ff]/10 blur-3xl" />
      </div>
      <div className="container relative mx-auto px-4 pb-12 pt-8 md:pb-16 md:pt-10">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {title}
        </h1>
        {description && (
          <div className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{description}</div>
        )}
        {children}
      </div>
    </section>
  );
}
