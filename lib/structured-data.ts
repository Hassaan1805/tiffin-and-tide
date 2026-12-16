/* schema.org JSON-LD builders, all from config. */
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import { WEEKDAYS } from "@/lib/hours";
import { t } from "@/lib/i18n";
import type { CafeEvent, Weekday } from "@/types/site";

const DAY_NAMES: Record<Weekday, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

function url(path = ""): string {
  return `${siteConfig.seo.siteUrl}${path}`;
}

function postalAddress() {
  const a = siteConfig.contact.address;
  return {
    "@type": "PostalAddress",
    streetAddress: [a.line1, a.line2].filter(Boolean).join(", "),
    addressLocality: `${a.neighbourhood}, ${a.city}`,
    addressRegion: a.state,
    postalCode: a.postalCode,
    addressCountry: a.countryCode,
  };
}

export function cafeSchema(): Record<string, unknown> {
  const { brand, contact, hours, seo, social, testimonials, demoMode, reservations } = siteConfig;

  const openingHoursSpecification = WEEKDAYS.flatMap((day) =>
    hours.weekly[day].map((r) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[day],
      opens: r.open,
      closes: r.close,
    })),
  );

  const sameAs = [social.instagram?.url, social.facebook?.url, seo.googleBusinessUrl].filter(Boolean);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": url("/#cafe"),
    name: brand.name,
    description: seo.description,
    url: url("/"),
    image: [seo.ogImage.src],
    telephone: contact.phone,
    email: contact.email,
    address: postalAddress(),
    geo: { "@type": "GeoCoordinates", latitude: contact.geo.lat, longitude: contact.geo.lng },
    hasMap: contact.directionsUrl,
    openingHoursSpecification,
    servesCuisine: seo.servesCuisine,
    priceRange: seo.priceRange,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    hasMenu: url("/menu"),
    acceptsReservations: reservations.enabled ? url("/reserve") : false,
    ...(sameAs.length ? { sameAs } : {}),
  };

  // Ratings only from real reviews: never in demo mode.
  if (!demoMode && testimonials.length > 0) {
    const avg = testimonials.reduce((sum, r) => sum + r.rating, 0) / testimonials.length;
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: testimonials.length,
      bestRating: 5,
    };
  }

  return schema;
}

export function menuSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${siteConfig.brand.name} menu`,
    url: url("/menu"),
    inLanguage: "en-IN",
    hasMenuSection: menu.categories.map((c) => ({
      "@type": "MenuSection",
      name: t(c.name),
      ...(c.description ? { description: t(c.description) } : {}),
      hasMenuItem: c.items.map((item) => {
        const diets = [
          item.diet === "veg" ? "https://schema.org/VegetarianDiet" : null,
          item.tags?.includes("vegan") ? "https://schema.org/VeganDiet" : null,
          item.tags?.includes("gluten-free") ? "https://schema.org/GlutenFreeDiet" : null,
        ].filter(Boolean);
        return {
          "@type": "MenuItem",
          name: t(item.name),
          description: t(item.description),
          ...(item.image ? { image: item.image.src } : {}),
          ...(diets.length ? { suitableForDiet: diets } : {}),
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "INR",
            availability: item.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          },
        };
      }),
    })),
  };
}

export function faqSchema(): Record<string, unknown> | null {
  if (siteConfig.faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((f) => ({
      "@type": "Question",
      name: t(f.question),
      acceptedAnswer: { "@type": "Answer", text: t(f.answer) },
    })),
  };
}

export function eventSchema(event: CafeEvent): Record<string, unknown> {
  const { brand } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: t(event.title),
    description: t(event.description),
    startDate: event.start,
    ...(event.end ? { endDate: event.end } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [event.image.src],
    location: { "@type": "Place", name: brand.name, address: postalAddress() },
    organizer: { "@type": "Organization", name: brand.name, url: url("/") },
    offers: {
      "@type": "Offer",
      price: event.price ?? 0,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: event.bookingUrl ?? url("/events"),
      validFrom: siteConfig.legal.lastUpdated,
    },
  };
}
