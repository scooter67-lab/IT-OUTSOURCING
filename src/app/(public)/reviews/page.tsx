import type { Metadata } from "next";
import { MessageSquarePlus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeIn } from "@/components/motion/fade-in";
import { ReviewCard } from "@/components/shared/review-card";
import { ReviewForm } from "@/components/forms/review-form";
import { Card } from "@/components/ui/card";
import { getApprovedReviews } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/reviews");
  return buildMetadata(seo, "/reviews");
}

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Отзывы" }]}
        title="Отзывы клиентов"
        description="Мнения наших клиентов о качестве IT-обслуживания"
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
      {reviews.length === 0 ? (
        <p className="mb-12 text-center text-muted-foreground">Отзывы скоро появятся</p>
      ) : (
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.05}>
              <ReviewCard {...review} />
            </FadeIn>
          ))}
        </div>
      )}

      <FadeIn>
        <Card className="mx-auto max-w-2xl p-7 md:p-10">
          <div className="mb-6 flex items-start gap-4">
            <div className="icon-tile h-12 w-12">
              <MessageSquarePlus className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold">Оставить отзыв</h2>
              <p className="mt-1 text-muted-foreground">
                Ваш отзыв будет опубликован после проверки модератором
              </p>
            </div>
          </div>
          <ReviewForm />
        </Card>
      </FadeIn>
      </div>
    </>
  );
}
