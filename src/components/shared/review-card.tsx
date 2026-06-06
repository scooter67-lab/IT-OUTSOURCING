import Image from "next/image";
import { Quote } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { Card, CardContent } from "@/components/ui/card";

interface ReviewCardProps {
  clientName: string;
  company?: string | null;
  text: string;
  rating: number;
  photoUrl?: string | null;
}

export function ReviewCard({ clientName, company, text, rating, photoUrl }: ReviewCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col p-6">
        <Quote className="mb-3 h-8 w-8 text-primary/30" />
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">&ldquo;{text}&rdquo;</p>
        <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={clientName}
              width={48}
              height={48}
              className="rounded-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              {clientName.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-medium">{clientName}</p>
            {company && <p className="text-xs text-muted-foreground">{company}</p>}
            <StarRating rating={rating} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
