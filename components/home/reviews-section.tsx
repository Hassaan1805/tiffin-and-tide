import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";

export function ReviewsSection() {
  const { testimonials, demoMode, social } = siteConfig;
  if (testimonials.length === 0) return null;
  const heading = siteConfig.home.headings.reviews;
  const googleReviews = social.external.find((l) => /google/i.test(l.label));

  return (
    <Section aria-labelledby="reviews-title" className="overflow-hidden">
      <Container>
        <Heading id="reviews-title" eyebrow={t(heading.eyebrow)} title={t(heading.title)} className="mb-10" />
        <ReviewsCarousel
          reviews={testimonials.map((r) => ({ name: r.name, text: t(r.text), rating: r.rating, source: r.source, date: r.date }))}
        />
        <p className="mt-2 text-caption text-muted">
          {demoMode ? "Demo content: sample reviews, not from real guests." : null}
          {!demoMode && googleReviews && (
            <a href={googleReviews.url} target="_blank" rel="noopener noreferrer" className="link">
              Read more on {googleReviews.label}
            </a>
          )}
        </p>
      </Container>
    </Section>
  );
}
