import Image from "next/image";
import { Quote } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { Card } from "@/components/ui/card";

interface ReviewCardProps {
  clientName: string;
  company?: string | null;
  text: string;
  rating: number;
  photoUrl?: string | null;
}

export function ReviewCard({ clientName, company, text, rating, photoUrl }: ReviewCardProps) {
  return (
    <Card className="flex h-full flex-col p-7 transition-colors duration-300 hover:border-primary/35">
      <div className="mb-5 flex items-center justify-between">
        <StarRating rating={rating} />
        <Quote className="h-8 w-8 text-primary/25" />
      </div>
      <p className="flex-1 text-[15px] leading-relaxed text-foreground/85">{text}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={clientName}
            width={44}
            height={44}
            className="rounded-full object-cover ring-2 ring-primary/30"
            loading="lazy"
          />
        ) : (
          <div className="icon-tile h-11 w-11 rounded-full text-sm font-bold">{clientName.charAt(0)}</div>
        )}
        <div>
          <p className="font-semibold">{clientName}</p>
          {company && <p className="text-sm text-muted-foreground">{company}</p>}
        </div>
      </div>
    </Card>
  );
}
