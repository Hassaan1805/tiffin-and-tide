/**
 * Site configuration schema.
 * Do NOT edit per client. Edit config/site.ts instead.
 */

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

export type Locale = "en" | "hi" | "mr";

/**
 * Translatable text. Write a plain string for English-only sites, or an
 * object once Hindi/Marathi are added: { en: "Menu", hi: "मेनू", mr: "मेनू" }.
 */
export type Text = string | ({ en: string } & Partial<Record<Exclude<Locale, "en">, string>>);

/** 24-hour time, "HH:mm", e.g. "08:30" or "23:00". */
export type TimeString = `${number}${number}:${number}${number}`;

/** ISO date, "YYYY-MM-DD". */
export type DateString = `${number}-${number}-${number}`;

export interface ImageAsset {
  src: string;
  alt: Text;
  /** Intrinsic size; used for aspect ratio and to prevent layout shift. */
  width: number;
  height: number;
}

/* ------------------------------------------------------------------ */
/* Brand and theme                                                     */
/* ------------------------------------------------------------------ */

export type Logo =
  | { type: "text"; text: string; /** Small line under the wordmark, e.g. "Est. 2021". */ subtext?: string }
  | { type: "image"; src: string; alt: string; width: number; height: number };

export interface BrandConfig {
  name: string;
  /** Used where space is tight (mobile header, WhatsApp messages). */
  shortName: string;
  tagline: Text;
  /** One line describing the cafe type, e.g. "All-day brunch & specialty coffee". */
  descriptor: Text;
  logo: Logo;
  foundedYear?: number;
}

export type ThemePreset = "terracotta" | "forest" | "minimal" | "moody";

/** All colours are hex strings ("#A84B23"). */
export interface ThemeTokens {
  bg: string;
  surface: string;
  surface2: string;
  inverse: string;
  onInverse: string;
  text: string;
  muted: string;
  primary: string;
  primaryHover: string;
  onPrimary: string;
  /** Decorative only. Never use as text on light backgrounds (see DESIGN.md §2b). */
  accent: string;
  border: string;
  inputBorder: string;
  success: string;
  error: string;
  veg: string;
  nonveg: string;
  whatsapp: string;
}

export interface ThemeConfig {
  preset: ThemePreset;
  /** Override individual tokens. Re-check contrast for anything you change. */
  overrides?: Partial<ThemeTokens>;
}

/* ------------------------------------------------------------------ */
/* Contact, location, hours                                            */
/* ------------------------------------------------------------------ */

export interface Address {
  line1: string;
  line2?: string;
  neighbourhood: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: "IN";
  /** Shown under the address: "Opposite the bakery with the blue shutters". */
  landmark?: Text;
}

export interface ContactConfig {
  /** E.164 format for tel: links, e.g. "+919820012345". */
  phone: string;
  /** How the number is printed, e.g. "+91 98200 12345". */
  phoneDisplay: string;
  /** Digits only, with country code and no "+", e.g. "919820012345". Used for wa.me links. */
  whatsapp: string;
  email: string;
  address: Address;
  geo: { lat: number; lng: number };
  /** Google Maps "Embed a map" src URL (or the keyless ?output=embed form). */
  mapsEmbedUrl: string;
  /** Link opened by "Get Directions". */
  directionsUrl: string;
  parkingNote?: Text;
  /** 14-digit FSSAI licence/registration number. Legally required on menus. */
  fssaiNumber: string;
  gstNumber?: string;
}

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** If close is earlier than or equal to open, the range runs past midnight. */
export interface TimeRange {
  open: TimeString;
  close: TimeString;
}

/** An empty array means closed all day. Split shifts use two ranges. */
export type WeeklyHours = Record<Weekday, TimeRange[]>;

export interface SpecialDay {
  date: DateString;
  /** Empty array means closed on that date. */
  ranges: TimeRange[];
  note?: Text;
}

export interface HoursConfig {
  /** IANA zone used to compute "Open now", whatever the visitor's device says. */
  timezone: string;
  weekly: WeeklyHours;
  /** Holidays and one-off changes. They override `weekly` on that date. */
  special?: SpecialDay[];
  note?: Text;
}

/* ------------------------------------------------------------------ */
/* Social and external                                                 */
/* ------------------------------------------------------------------ */

export interface ExternalLink {
  /** Plain text only: no third-party logos. */
  label: string;
  url: string;
}

export interface SocialConfig {
  instagram?: { handle: string; url: string };
  facebook?: { url: string };
  /** Zomato, Swiggy, Google reviews, and so on. Rendered as text links. */
  external: ExternalLink[];
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export type AmenityKey =
  | "wifi"
  | "pet-friendly"
  | "outdoor-seating"
  | "live-music"
  | "work-friendly"
  | "power-outlets"
  | "parking"
  | "wheelchair"
  | "air-conditioned"
  | "kid-friendly";

export interface Amenity {
  key: AmenityKey;
  label: Text;
  note?: Text;
}

export type GalleryCategory = "food" | "interiors" | "events";

export interface GalleryImage extends ImageAsset {
  category: GalleryCategory;
  /** Hint for the editorial grid. Defaults to "normal". */
  span?: "normal" | "wide" | "tall" | "large";
}

export interface Testimonial {
  name: string;
  text: Text;
  rating: 1 | 2 | 3 | 4 | 5;
  source: "Google" | "Zomato" | "Instagram" | "In person";
  /** "YYYY-MM" or "YYYY-MM-DD". */
  date?: string;
}

export interface CafeEvent {
  /** URL-safe and unique, e.g. "latte-art-throwdown-jan". */
  id: string;
  title: Text;
  /** ISO datetime with offset, e.g. "2027-01-10T18:00:00+05:30". */
  start: string;
  end?: string;
  description: Text;
  image: ImageAsset;
  /** null means free entry. */
  price: number | null;
  /** External link, or leave out to use "Book on WhatsApp". */
  bookingUrl?: string;
  capacityNote?: Text;
}

export interface EventsConfig {
  /** The events section and page hide when false, or when no event is upcoming. */
  enabled: boolean;
  items: CafeEvent[];
}

export interface FAQ {
  question: Text;
  answer: Text;
}

/* ------------------------------------------------------------------ */
/* Reservations and ordering                                           */
/* ------------------------------------------------------------------ */

export interface ReservationConfig {
  enabled: boolean;
  /** Bookable start times, shown in this order. */
  timeSlots: TimeString[];
  minPartySize: number;
  maxPartySize: number;
  /** Shown when someone needs more seats than maxPartySize. */
  largeGroupNote: Text;
  /** How many days ahead people can book (today counts as day 0). */
  advanceDays: number;
  /** Minimum minutes between now and a same-day slot. */
  sameDayLeadMinutes: number;
  closedWeekdays: Weekday[];
  closedDates: DateString[];
  occasions: Text[];
  /** Shown after a successful request. */
  confirmationNote: Text;
}

export interface DeliveryArea {
  name: Text;
  fee: number;
  /** Overrides the global minimum order for this area. */
  minimumOrder?: number;
}

export interface WhatsAppOrderingConfig {
  enabled: boolean;
  /** Minimum subtotal in ₹ (before fees). */
  minimumOrder: number;
  /** Last time orders are accepted each day. */
  cutoffTime: TimeString;
  pickup: { enabled: boolean; note?: Text };
  delivery: {
    enabled: boolean;
    areas: DeliveryArea[];
    /** Delivery is free at or above this subtotal. Leave out to always charge. */
    freeAbove?: number;
    note?: Text;
  };
  packagingFee?: number;
  /** First line of the WhatsApp message. */
  greeting: Text;
}

/* ------------------------------------------------------------------ */
/* Menu-wide settings                                                  */
/* ------------------------------------------------------------------ */

export interface MenuSettings {
  pricesIncludeTax: boolean;
  /** Shown under the menu. Wording should follow pricesIncludeTax. */
  taxNote: Text;
  allergenNote: Text;
  availabilityNote: Text;
}

/* ------------------------------------------------------------------ */
/* Page content                                                        */
/* ------------------------------------------------------------------ */

export interface HomeContent {
  hero: {
    eyebrow: Text;
    /** Wrap one word in *asterisks* to set it in italic (the signature type move). */
    headline: Text;
    subheadline: Text;
    image: ImageAsset;
    layout: "split" | "fullbleed";
  };
  signature: {
    eyebrow: Text;
    title: Text;
    /** Menu item ids from data/menu.ts. Their names, prices and images stay in sync. Use 3 or 4. */
    itemIds: string[];
  };
  story: {
    eyebrow: Text;
    title: Text;
    body: Text[];
    images: [ImageAsset, ImageAsset];
    linkLabel: Text;
  };
  menuPreview: {
    eyebrow: Text;
    title: Text;
    /** Category ids from data/menu.ts. */
    categoryIds: string[];
    itemsPerCategory: number;
  };
  /** Headings for the remaining home sections. */
  headings: Record<"gallery" | "amenities" | "events" | "reviews" | "visit", { eyebrow: Text; title: Text }>;
  instagram: {
    title: Text;
    body: Text;
    images: ImageAsset[];
  };
  finalCta: {
    title: Text;
    body: Text;
    image: ImageAsset;
  };
}

export interface PageIntro {
  eyebrow: Text;
  /** Wrap one word in *asterisks* for italic. */
  title: Text;
  lead: Text;
}

export type PageKey = "menu" | "reserve" | "events" | "gallery" | "contact";

export interface AboutContent {
  title: Text;
  intro: Text;
  paragraphs: Text[];
  image: ImageAsset;
  valuesHeading: { eyebrow: Text; title: Text };
  values: { title: Text; body: Text }[];
  teamHeading: { eyebrow: Text; title: Text };
  team: { name: string; role: Text; image?: ImageAsset }[];
}

/* ------------------------------------------------------------------ */
/* SEO and legal                                                       */
/* ------------------------------------------------------------------ */

export interface SeoConfig {
  /** Production URL, without a trailing slash. */
  siteUrl: string;
  defaultTitle: string;
  /** "%s" is replaced by the page title. */
  titleTemplate: string;
  description: string;
  ogImage: ImageAsset;
  keywords: string[];
  priceRange: "₹" | "₹₹" | "₹₹₹" | "₹₹₹₹";
  servesCuisine: string[];
  googleBusinessUrl?: string;
}

export interface LegalSection {
  heading: Text;
  body: Text[];
}

export interface LegalConfig {
  /** Shows a "replace before launch" banner on the legal pages. */
  isPlaceholder: boolean;
  businessLegalName: string;
  lastUpdated: DateString;
  privacy: LegalSection[];
  terms: LegalSection[];
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export interface SiteConfig {
  /**
   * Demo mode labels sample reviews and events as "Demo content" and turns
   * off review structured data. Set to false only with real content.
   */
  demoMode: boolean;
  i18n: { defaultLocale: Locale; locales: Locale[] };
  currency: "INR";
  brand: BrandConfig;
  theme: ThemeConfig;
  contact: ContactConfig;
  hours: HoursConfig;
  social: SocialConfig;
  amenities: Amenity[];
  home: HomeContent;
  /** Intro copy at the top of inner pages. */
  pages: Record<PageKey, PageIntro>;
  about: AboutContent;
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  events: EventsConfig;
  reservations: ReservationConfig;
  ordering: WhatsAppOrderingConfig;
  menu: MenuSettings;
  faqHeading: { eyebrow: Text; title: Text };
  faqs: FAQ[];
  seo: SeoConfig;
  legal: LegalConfig;
}
