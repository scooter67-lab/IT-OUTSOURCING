import Link from "next/link";
import { ArrowRight, MessageSquarePlus } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ReviewCard } from "@/components/shared/review-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ReviewForm } from "@/components/forms/review-form";
import { Card } from "@/components/ui/card";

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
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <FadeIn className="mb-14">
          <SectionHeading
            eyebrow="Отзывы"
            title={
              <>
                Отзывы <span className="text-gradient">клиентов</span>
              </>
            }
            description="Нам доверяют компании из разных отраслей и частные клиенты"
          />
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
          <Card className="mx-auto max-w-2xl p-7 md:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="icon-tile h-12 w-12">
                <MessageSquarePlus className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Оставить отзыв</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Поделитесь впечатлениями — отзыв появится после модерации
                </p>
              </div>
            </div>
            <ReviewForm compact />
          </Card>
        </FadeIn>

        {reviews.length > 0 && (
          <FadeIn className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/30 px-8 text-base font-semibold transition-colors hover:border-primary/60 hover:bg-primary/5"
            >
              Все отзывы <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
