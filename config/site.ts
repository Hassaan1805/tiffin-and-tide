/**
 * ============================================================
 *  SITE CONFIG: the only file (with data/menu.ts) you edit per client.
 * ============================================================
 *  Demo business: "Tiffin & Tide", a fictional all-day brunch and
 *  specialty coffee cafe in Bandra West, Mumbai.
 *
 *  Lines marked  // REPLACE  must change before launch.
 *  Everything else is sample copy you can keep or rewrite.
 *  Text fields accept a plain string, or { en, hi, mr } for multiple languages.
 * ============================================================
 */
import { unsplash } from "@/lib/images";
import type { SiteConfig } from "@/types/site";

/* Shared images, defined once and reused across sections. */
const img = {
  interiorBright: unsplash(
    "1554118811-1e0d58224f24",
    "A sunlit cafe with tall windows, potted plants and wooden tables",
    2400,
    1600,
  ),
  interiorPlants: unsplash(
    "1600093463592-8e36ae95ef56",
    "Hanging plants and greenery above the cafe counter",
    2400,
    1600,
  ),
  windowTable: unsplash(
    "1445116572660-236099ec97a0",
    "A small table by the window, framed by leafy plants",
    1600,
    1200,
  ),
  windowSeat: unsplash(
    "1534040385115-33dcb3acba5b",
    "A cup of coffee on a wooden window ledge in afternoon light",
    1200,
    1600,
  ),
  coffeeBar: unsplash(
    "1453614512568-c4024d13c247",
    "The coffee bar: white tiles, open shelves and an espresso machine",
    1600,
    1200,
  ),
  pourOver: unsplash(
    "1442512595331-e89e73853f31",
    "A kettle pouring water over a pour-over coffee filter",
    1200,
    1500,
  ),
  lattesCheers: unsplash(
    "1495474472287-4d71bcdd2085",
    "Friends clinking cups of latte over a wooden table",
    1600,
    1200,
  ),
  brunchSpread: unsplash(
    "1504754524776-8f4f37790ca0",
    "A brunch table seen from above: waffles, fruit, eggs and coffee",
    2400,
    1600,
  ),
  frenchToast: unsplash(
    "1484723091739-30a097e8f929",
    "Thick French toast stacked with banana and blueberries",
    1200,
    1600,
  ),
  coffeeFlight: unsplash(
    "1497935586351-b67a49e012bf",
    "A wooden board with espresso, coffee grounds and a small latte",
    1600,
    1200,
  ),
  eveningCrowd: unsplash(
    "1525610553991-2bede1a236e2",
    "A busy evening at the cafe, people talking at the counter",
    2400,
    1600,
  ),
  lattePour: unsplash(
    "1541167760496-1628856ab772",
    "Milk being poured into a cup to make latte art",
    1600,
    1200,
  ),
  tableSpread: unsplash(
    "1600891964599-f61ba0e24092",
    "Several shared plates spread across a table",
    2400,
    1600,
  ),
  sourdough: unsplash(
    "1509440159596-0249088772ff",
    "Freshly baked crusty loaves dusted with flour",
    1600,
    1200,
  ),
} as const;

export const siteConfig: SiteConfig = {
  /** Set to false once reviews, events and contact details are real. */
  demoMode: true,

  i18n: { defaultLocale: "en", locales: ["en"] },
  currency: "INR",

  /* ---------------------------------------------------------- */
  brand: {
    name: "Tiffin & Tide", // REPLACE
    shortName: "Tiffin & Tide", // REPLACE
    tagline: "Slow mornings, strong coffee, and a table that's always yours.",
    descriptor: "All-day brunch & specialty coffee in Bandra West",
    logo: { type: "text", text: "Tiffin & Tide", subtext: "Bandra · Est. 2021" }, // REPLACE
    foundedYear: 2021,
  },

  /* ---------------------------------------------------------- */
  theme: {
    preset: "terracotta",
    overrides: {},
  },

  /* ---------------------------------------------------------- */
  contact: {
    phone: "+910000000000", // REPLACE (use your own number for demos)
    phoneDisplay: "+91 00000 00000", // REPLACE
    whatsapp: "910000000000", // REPLACE (digits only, with country code)
    email: "hello@example.com", // REPLACE
    address: {
      line1: "Ground floor, 12 Perry Cross Road", // REPLACE (demo address)
      neighbourhood: "Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400050",
      countryCode: "IN",
      landmark: "Two minutes' walk from Carter Road, look for the terracotta door",
    },
    geo: { lat: 19.0593, lng: 72.8303 }, // REPLACE
    mapsEmbedUrl: "https://www.google.com/maps?q=19.0593,72.8303&z=17&output=embed", // REPLACE
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=19.0593,72.8303", // REPLACE
    parkingNote:
      "Street parking on Perry Cross Road is tight after 6 pm. The paid lot at Carter Road is a 3-minute walk.",
    fssaiNumber: "00000000000000", // REPLACE (14 digits)
    gstNumber: undefined, // optional, e.g. "27ABCDE1234F1Z5"
  },

  /* ---------------------------------------------------------- */
  hours: {
    timezone: "Asia/Kolkata",
    weekly: {
      mon: [{ open: "08:00", close: "17:00" }],
      tue: [{ open: "08:00", close: "23:00" }],
      wed: [{ open: "08:00", close: "23:00" }],
      thu: [{ open: "08:00", close: "23:00" }],
      fri: [{ open: "08:00", close: "00:30" }],
      sat: [{ open: "08:00", close: "00:30" }],
      sun: [{ open: "08:30", close: "23:00" }],
    },
    special: [
      { date: "2026-12-25", ranges: [{ open: "10:00", close: "18:00" }], note: "Christmas Day: short hours" },
      { date: "2027-01-01", ranges: [{ open: "11:00", close: "23:00" }], note: "New Year's Day: late start" },
    ],
    note: "Kitchen closes 45 minutes before we do. Coffee keeps going till close.",
  },

  /* ---------------------------------------------------------- */
  social: {
    instagram: { handle: "tiffinandtide_demo", url: "https://www.instagram.com/tiffinandtide_demo" }, // REPLACE
    facebook: undefined,
    external: [
      // REPLACE with the cafe's real listing URLs, or remove.
      { label: "Google reviews", url: "https://www.google.com/maps" },
      { label: "Zomato", url: "https://www.zomato.com/mumbai" },
      { label: "Swiggy", url: "https://www.swiggy.com/city/mumbai" },
    ],
  },

  /* ---------------------------------------------------------- */
  amenities: [
    { key: "wifi", label: "Free Wi-Fi", note: "Password's on your bill" },
    { key: "work-friendly", label: "Work-friendly", note: "Laptops welcome till 6 pm on weekdays" },
    { key: "power-outlets", label: "Plug points", note: "At the long table and window seats" },
    { key: "pet-friendly", label: "Dog-friendly", note: "Water bowls on the verandah" },
    { key: "outdoor-seating", label: "Verandah seating" },
    { key: "air-conditioned", label: "Air-conditioned inside" },
    { key: "live-music", label: "Acoustic Fridays", note: "From 8 pm, no cover charge" },
  ],

  /* ---------------------------------------------------------- */
  home: {
    hero: {
      eyebrow: "Bandra West · Since 2021",
      headline: "Slow mornings, *strong* coffee.",
      subheadline:
        "An all-day brunch kitchen and coffee bar in an old Bandra bungalow. Pull up a chair, stay a while.",
      image: img.interiorBright,
      layout: "split",
    },
    signature: {
      eyebrow: "What we're known for",
      title: "The plates people come back for",
      itemIds: ["jaggery-pancakes", "tender-coconut-cold-brew", "bombay-masala-grilled", "butter-croissant"],
    },
    story: {
      eyebrow: "Our story",
      title: "A bungalow, a borrowed espresso machine, and a lot of akuri",
      body: [
        "Tiffin & Tide started in 2021 in the front room of a 1940s Bandra bungalow, with six tables and a second-hand espresso machine we're still paying off in gratitude.",
        "We roast with small estates in Chikmagalur and Araku, bake our sourdough every morning, and cook breakfast the way Bombay likes it: generous, a little spicy, and served all day.",
      ],
      images: [img.coffeeBar, img.pourOver],
      linkLabel: "Read the whole story",
    },
    menuPreview: {
      eyebrow: "On the menu",
      title: "Something for every hour of the day",
      categoryIds: ["coffee", "breakfast", "bakery"],
      itemsPerCategory: 3,
    },
    headings: {
      gallery: { eyebrow: "Inside", title: "Come for breakfast, *stay* for the light" },
      amenities: { eyebrow: "Good to know", title: "Made for long mornings" },
      events: { eyebrow: "Coming up", title: "Evenings worth leaving the house for" },
      reviews: { eyebrow: "Kind words", title: "What our regulars say" },
      visit: { eyebrow: "Visit us", title: "Find the *terracotta* door" },
    },
    instagram: {
      title: "Follow along",
      body: "Daily bakes, new beans, and the occasional dog who's made himself at home.",
      images: [img.lattePour, img.frenchToast, img.windowSeat, img.coffeeFlight, img.sourdough, img.lattesCheers],
    },
    finalCta: {
      title: "Your table's waiting",
      body: "Book ahead for weekend brunch. It fills up by 10.",
      image: img.eveningCrowd,
    },
  },

  /* ---------------------------------------------------------- */
  pages: {
    menu: {
      eyebrow: "Breakfast till close",
      title: "The *menu*",
      lead: "Tap Add on anything that looks good, then send the order to us on WhatsApp for pickup or delivery.",
    },
    reserve: {
      eyebrow: "Reservations",
      title: "Save yourself a *seat*",
      lead: "Tell us when you're coming. We'll hold the table and confirm within the hour.",
    },
    events: {
      eyebrow: "Events",
      title: "Things worth leaving the house *for*",
      lead: "Small, friendly evenings and weekend workshops. Most fill up, so book early.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "A look *inside*",
      lead: "The bungalow, the bakes, and the people who make the mornings happen.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Say *hello*",
      lead: "WhatsApp is quickest. We reply between 8 am and 10 pm.",
    },
  },

  /* ---------------------------------------------------------- */
  about: {
    title: "The story so far",
    intro:
      "We wanted the kind of cafe we kept looking for: good coffee, real breakfast, and nobody hurrying you out.",
    paragraphs: [
      "Tiffin & Tide opened in 2021 in the front rooms of a 1940s bungalow off Perry Cross Road. We kept the Mangalore-tiled roof, the old window grilles and the mango tree. Most of the furniture came from Chor Bazaar.",
      "The coffee comes from two small estates, one in Chikmagalur and one in the Araku Valley. We buy directly and roast in small batches, so the beans you drink this week were roasted last week.",
      "The kitchen cooks the breakfasts we grew up on (akuri, keema pav, a proper masala toast) next to the ones we fell for later: sourdough, slow-cooked eggs, buttermilk-soft pancakes sweetened with jaggery.",
      "We're open from 8 am because Bandra wakes up early, and we serve breakfast until close because not everyone does.",
    ],
    image: img.interiorPlants,
    valuesHeading: { eyebrow: "What we care about", title: "Three house *rules*" },
    values: [
      { title: "Sourced, not sold", body: "Coffee from estates we've visited. Bread baked here every morning." },
      { title: "Stay as long as you like", body: "One coffee or five, the table is yours." },
      { title: "Kind to the neighbourhood", body: "Dogs welcome, plastic-free takeaway, leftovers to a local shelter." },
    ],
    teamHeading: { eyebrow: "The people", title: "Who's behind the counter" },
    team: [
      { name: "Anaya", role: "Co-founder & head of coffee" }, // REPLACE
      { name: "Rohan", role: "Co-founder & kitchen" }, // REPLACE
      { name: "Farzana", role: "Head baker" }, // REPLACE
    ],
  },

  /* ---------------------------------------------------------- */
  gallery: [
    { ...img.interiorBright, category: "interiors", span: "large" },
    { ...img.brunchSpread, category: "food", span: "wide" },
    { ...img.windowSeat, category: "interiors", span: "tall" },
    { ...img.lattePour, category: "food" },
    { ...img.coffeeBar, category: "interiors" },
    { ...img.frenchToast, category: "food", span: "tall" },
    { ...img.interiorPlants, category: "interiors", span: "wide" },
    { ...img.coffeeFlight, category: "food" },
    { ...img.eveningCrowd, category: "events", span: "wide" },
    { ...img.windowTable, category: "interiors" },
    { ...img.lattesCheers, category: "events" },
    { ...img.tableSpread, category: "food" },
  ],

  /* ---------------------------------------------------------- */
  /* SAMPLE REVIEWS: labelled "Demo content" while demoMode is true. Replace with real ones. */
  testimonials: [
    {
      name: "Priya M.",
      text: "The tender coconut cold brew is the only reason I survived May. The jaggery pancakes are the reason I keep coming back in December.",
      rating: 5,
      source: "Google",
      date: "2026-11",
    },
    {
      name: "Karan S.",
      text: "Worked here three mornings a week for a month. Good Wi-Fi, plug points that actually work, and nobody gave me a look for nursing one flat white.",
      rating: 5,
      source: "Google",
      date: "2026-10",
    },
    {
      name: "Meher D.",
      text: "Akuri like my grandmother's, with better sourdough. Weekend brunch gets busy, so book.",
      rating: 4,
      source: "Zomato",
      date: "2026-09",
    },
    {
      name: "Aditya R.",
      text: "Brought our beagle. They brought him water before they brought us menus.",
      rating: 5,
      source: "Instagram",
      date: "2026-11",
    },
    {
      name: "Sana K.",
      text: "The filter kaapi comes in a proper brass dabara-tumbler. Small thing, made my day.",
      rating: 5,
      source: "Google",
      date: "2026-08",
    },
  ],

  /* ---------------------------------------------------------- */
  events: {
    enabled: true,
    items: [
      {
        id: "latte-art-throwdown-jan-2027",
        title: "Latte Art Throwdown",
        start: "2027-01-10T18:30:00+05:30",
        end: "2027-01-10T21:00:00+05:30",
        description:
          "Eight home baristas, one espresso machine, and a jug of steamed milk each. Come to compete or just to cheer. Every entrant gets a bag of our house roast.",
        image: img.lattePour,
        price: null,
        capacityNote: "8 competitor spots. Spectators welcome.",
      },
      {
        id: "sourdough-sunday-jan-2027",
        title: "Sourdough Sunday: a beginner's workshop",
        start: "2027-01-24T09:00:00+05:30",
        end: "2027-01-24T12:00:00+05:30",
        description:
          "Our head baker walks you through starter, shaping and scoring. You take home a loaf, a jar of starter, and breakfast is included.",
        image: img.sourdough,
        price: 2200,
        capacityNote: "Limited to 10 people.",
      },
    ],
  },

  /* ---------------------------------------------------------- */
  reservations: {
    enabled: true,
    timeSlots: [
      "08:30", "09:30", "10:30", "11:30", "12:30", "13:30", "14:30",
      "16:00", "17:00", "18:30", "19:30", "20:30", "21:30",
    ],
    minPartySize: 1,
    maxPartySize: 8,
    largeGroupNote: "For 9 or more, message us on WhatsApp and we'll set up the long table.",
    advanceDays: 30,
    sameDayLeadMinutes: 60,
    closedWeekdays: [],
    closedDates: [],
    occasions: ["Birthday", "Anniversary", "Date", "Work meeting", "Just because"],
    confirmationNote:
      "We'll confirm on WhatsApp or by phone within an hour (8 am to 10 pm). We hold tables for 15 minutes.",
  },

  /* ---------------------------------------------------------- */
  ordering: {
    enabled: true,
    minimumOrder: 400,
    cutoffTime: "22:15",
    pickup: { enabled: true, note: "Ready in about 20 minutes. We'll message you." },
    delivery: {
      enabled: true,
      areas: [
        { name: "Bandra West", fee: 40 },
        { name: "Khar West", fee: 60 },
        { name: "Santacruz West", fee: 80, minimumOrder: 600 },
      ],
      freeAbove: 1200,
      note: "We deliver ourselves within about 4 km. Payment by UPI or cash on delivery.",
    },
    packagingFee: 20,
    greeting: "Hi Tiffin & Tide! I'd like to place an order:",
  },

  /* ---------------------------------------------------------- */
  menu: {
    pricesIncludeTax: false,
    taxNote: "Prices are exclusive of 5% GST.",
    allergenNote:
      "Please tell us about allergies before ordering. Our kitchen handles nuts, dairy, gluten, and eggs.",
    availabilityNote: "Items subject to availability.",
  },

  /* ---------------------------------------------------------- */
  faqHeading: { eyebrow: "FAQ", title: "Before you *ask*" },
  faqs: [
    {
      question: "Do you take reservations?",
      answer:
        "Yes, book online or on WhatsApp. Walk-ins are welcome too, but weekend mornings fill up by 10.",
    },
    {
      question: "Is breakfast really served all day?",
      answer: "Yes, until the kitchen closes, 45 minutes before closing time.",
    },
    {
      question: "Can I work from the cafe?",
      answer:
        "On weekdays, absolutely. We have Wi-Fi and plug points. On weekends from 10 am to 3 pm we keep laptops to the window bar so brunch tables stay free.",
    },
    {
      question: "Do you have vegan or gluten-free options?",
      answer:
        "Several. Look for the Vegan and Gluten-free tags on the menu. We swap in oat milk at no charge for any vegan-tagged drink.",
    },
    {
      question: "Are dogs allowed?",
      answer: "On the verandah, always. Inside on weekday mornings if they're calm.",
    },
    {
      question: "How does WhatsApp ordering work?",
      answer:
        "Add items on our menu page, tap 'Send order on WhatsApp', and the order arrives in our chat ready to confirm. Pay by UPI or cash when you collect or receive it.",
    },
  ],

  /* ---------------------------------------------------------- */
  seo: {
    siteUrl: "https://tiffin-and-tide.vercel.app", // REPLACE with the real domain
    defaultTitle: "Tiffin & Tide | All-day brunch & specialty coffee in Bandra West",
    titleTemplate: "%s | Tiffin & Tide",
    description:
      "All-day brunch, sourdough baked every morning, and single-estate coffee in a 1940s Bandra bungalow. Reserve a table or order on WhatsApp.",
    ogImage: img.interiorBright,
    keywords: [
      "cafe in Bandra West",
      "brunch Bandra",
      "specialty coffee Mumbai",
      "all-day breakfast Mumbai",
      "work-friendly cafe Bandra",
      "dog-friendly cafe Mumbai",
    ],
    priceRange: "₹₹",
    servesCuisine: ["Cafe", "Breakfast", "Brunch", "Coffee", "Bakery", "Continental", "Indian"],
    googleBusinessUrl: undefined, // REPLACE with the Google Business Profile link
  },

  /* ---------------------------------------------------------- */
  legal: {
    isPlaceholder: true, // REPLACE: set to false after a professional review
    businessLegalName: "Tiffin & Tide Hospitality LLP (demo)", // REPLACE
    lastUpdated: "2026-12-16",
    privacy: [
      {
        heading: "What we collect",
        body: [
          "When you request a reservation we collect your name, phone number, preferred date and time, party size, and any notes you add.",
          "When you order on WhatsApp, your order and details go straight to our WhatsApp chat. This website does not store them.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "Only to confirm and manage your booking or order, and to contact you about it. We do not sell or share your information for marketing.",
        ],
      },
      {
        heading: "Analytics",
        body: [
          "If analytics is enabled, we use privacy-friendly, aggregated statistics to see which pages are useful. You'll see a notice and can decline.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "Email or WhatsApp us to see, correct, or delete the details we hold about you. We'll respond within 30 days.",
        ],
      },
    ],
    terms: [
      {
        heading: "Reservations",
        body: [
          "A reservation request is confirmed only when we reply. We hold tables for 15 minutes past the booked time.",
        ],
      },
      {
        heading: "Orders and prices",
        body: [
          "Prices and availability can change without notice. A WhatsApp order is confirmed only when we reply with the total.",
          "Delivery times are estimates. Payment is by UPI or cash on pickup or delivery.",
        ],
      },
      {
        heading: "Allergies",
        body: [
          "Our kitchen handles nuts, dairy, gluten, and eggs. Tell us about allergies before ordering. We can't guarantee any dish is free of trace allergens.",
        ],
      },
    ],
  },
};
