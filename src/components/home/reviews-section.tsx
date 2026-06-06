import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ReviewCard } from "@/components/shared/review-card";
import { ReviewForm } from "@/components/forms/review-form";
import { Card, CardContent } from "@/components/ui/card";

interface Review {
  id: string;
  clientName: string;
  company: string | null;
  text: string;
  rating: number;
  photoUrl: string | null;
}

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <FadeIn className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Отзывы клиентов</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Нам доверяют компании из разных отраслей
          </p>
        </FadeIn>

        {reviews.length > 0 && (
          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review, i) => (
              <FadeIn key={review.id} delay={i * 0.1}>
                <ReviewCard {...review} />
              </FadeIn>
            ))}
          </div>
        )}

        <FadeIn>
          <Card className="mx-auto max-w-2xl">
            <CardContent className="p-6">
              <h3 className="mb-1 text-xl font-semibold">Оставить отзыв</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Поделитесь впечатлениями — отзыв появится после модерации
              </p>
              <ReviewForm compact />
            </CardContent>
          </Card>
        </FadeIn>

        {reviews.length > 0 && (
          <FadeIn className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
            >
              Все отзывы <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
