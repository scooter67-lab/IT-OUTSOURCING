import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { AdvantagesSection } from "@/components/home/advantages-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhyUsSection } from "@/components/home/why-us-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { CtaSection } from "@/components/home/cta-section";
import {
  getActiveServices,
  getApprovedReviews,
  getPageContent,
} from "@/lib/data";
import { buildMetadata, getSeoForPath } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForPath("/");
  return buildMetadata(seo, "/");
}

export default async function HomePage() {
  const [services, reviews, pageContent] = await Promise.all([
    getActiveServices(),
    getApprovedReviews(3),
    getPageContent("HOME"),
  ]);

  const content = pageContent as {
    heroTitle?: string;
    heroSubtitle?: string;
  } | null;

  return (
    <>
      <HeroSection
        title={content?.heroTitle}
        subtitle={content?.heroSubtitle}
      />
      <AdvantagesSection />
      <ServicesSection services={services} />
      <WhyUsSection />
      <ReviewsSection reviews={reviews} />
      <CtaSection />
    </>
  );
}
