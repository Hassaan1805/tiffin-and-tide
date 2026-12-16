import { Amenities } from "@/components/home/amenities";
import { EventsSection } from "@/components/home/events-section";
import { FinalCta } from "@/components/home/final-cta";
import { GallerySection } from "@/components/home/gallery-section";
import { Hero } from "@/components/home/hero";
import { InstagramSection } from "@/components/home/instagram-section";
import { MenuPreview } from "@/components/home/menu-preview";
import { ReviewsSection } from "@/components/home/reviews-section";
import { SignatureItems } from "@/components/home/signature-items";
import { StoryTeaser } from "@/components/home/story-teaser";
import { VisitSection } from "@/components/home/visit-section";
import { JsonLd } from "@/components/seo/json-ld";
import { cafeSchema } from "@/lib/structured-data";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={cafeSchema()} />
      <Hero />
      <SignatureItems />
      <StoryTeaser />
      <MenuPreview />
      <GallerySection />
      <Amenities />
      <EventsSection />
      <ReviewsSection />
      <VisitSection />
      <InstagramSection />
      <FinalCta />
    </>
  );
}
