import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FadeIn } from "@/components/motion/fade-in";
import { ReviewCard } from "@/components/shared/review-card";
import { ReviewForm } from "@/components/forms/review-form";
import { Card, CardContent } from "@/components/ui/card";
import { getApprovedReviews } from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/reviews");
  return buildMetadata(seo, "/reviews");
}

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews();

  return (
    <div className="container mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: "Отзывы" }]} />

      <FadeIn>
        <h1 className="mb-4 text-4xl font-bold">Отзывы клиентов</h1>
        <p className="mb-12 max-w-3xl text-lg text-muted-foreground">
          Мнения наших клиентов о качестве IT-обслуживания
        </p>
      </FadeIn>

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
        <Card className="mx-auto max-w-2xl">
          <CardContent className="p-6 md:p-8">
            <h2 className="mb-1 text-2xl font-semibold">Оставить отзыв</h2>
            <p className="mb-6 text-muted-foreground">
              Ваш отзыв будет опубликован после проверки модератором
            </p>
            <ReviewForm />
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
