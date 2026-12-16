/**
 * ============================================================
 *  MENU: edit this file per client (together with config/site.ts).
 * ============================================================
 *  - Prices are whole rupees (no ₹ sign, no commas): 260, not "₹260".
 *  - diet: "veg" | "nonveg" | "egg"   (FSSAI marking)
 *  - tags: "bestseller" | "new" | "spicy" | "vegan" | "gluten-free"
 *  - Item ids must be unique. Never reuse an old id for a different dish.
 *  - Sold out today? Set available: false (and optionally availabilityNote).
 *  - Images are optional. Items without photos render as clean text rows.
 * ============================================================
 */
import { unsplash } from "@/lib/images";
import type { Menu, MenuAddOn } from "@/types/menu";

/* Reusable add-ons */
const milkSwap: MenuAddOn[] = [
  { id: "oat-milk", label: "Oat milk", price: 80 },
  { id: "almond-milk", label: "Almond milk", price: 80 },
];
const extraShot: MenuAddOn = { id: "extra-shot", label: "Extra shot", price: 60 };

export const menu: Menu = {
  updatedLabel: "Updated December 2026",
  categories: [
    /* ------------------------------------------------------------ */
    {
      id: "coffee",
      name: "Coffee",
      description: "Single-estate beans from Chikmagalur and Araku, roasted in small batches.",
      items: [
        {
          id: "espresso",
          name: "Espresso",
          description: "A double shot of this week's house roast. Dark chocolate, jaggery, a little stone fruit.",
          price: 180,
          diet: "veg",
          tags: ["vegan", "gluten-free"],
          image: unsplash("1514432324607-a09d9b4aefdd", "A cup of black coffee seen from above", 800, 800),
          available: true,
        },
        {
          id: "cortado",
          name: "Cortado",
          description: "Equal parts espresso and silky milk, served in a small glass.",
          price: 220,
          diet: "veg",
          tags: ["gluten-free"],
          image: unsplash("1559496417-e7f25cb247f3", "A cortado in a small glass on a sunlit table", 800, 800),
          addOns: milkSwap,
          available: true,
        },
        {
          id: "cappuccino",
          name: "Cappuccino",
          description: "Double shot, velvety foam, and a dusting of cocoa if you like.",
          price: 260,
          diet: "veg",
          tags: ["bestseller", "gluten-free"],
          image: unsplash("1572442388796-11668a67e53d", "A cappuccino with leaf latte art in a white cup", 800, 800),
          variants: [
            { id: "regular", label: "Regular", price: 260 },
            { id: "large", label: "Large", price: 310 },
          ],
          addOns: [...milkSwap, extraShot],
          available: true,
        },
        {
          id: "flat-white",
          name: "Flat white",
          description: "Ristretto shots with thin, glossy milk. Stronger than a latte, smoother than a cortado.",
          price: 280,
          diet: "veg",
          tags: ["gluten-free"],
          image: unsplash("1541167760496-1628856ab772", "Milk being poured into a flat white", 800, 800),
          addOns: [...milkSwap, extraShot],
          available: true,
        },
        {
          id: "filter-kaapi",
          name: "Mysore filter kaapi",
          description: "Coffee-chicory decoction and frothy milk, served in a brass dabara-tumbler.",
          price: 190,
          diet: "veg",
          tags: ["bestseller", "gluten-free"],
          available: true,
        },
        {
          id: "single-estate-pour-over",
          name: "Single-estate pour-over",
          description: "Hand-brewed in a V60. Ask what's on rotation: this month it's a washed Araku with notes of orange and honey.",
          price: 320,
          diet: "veg",
          tags: ["new", "vegan", "gluten-free"],
          image: unsplash("1442512595331-e89e73853f31", "Water poured over a pour-over coffee filter", 800, 800),
          available: true,
        },
        {
          id: "dark-chocolate-mocha",
          name: "Dark chocolate mocha",
          description: "Espresso, 70% Kerala cacao ganache and steamed milk. Dessert in a cup.",
          price: 320,
          diet: "veg",
          tags: ["gluten-free"],
          variants: [
            { id: "regular", label: "Regular", price: 320 },
            { id: "large", label: "Large", price: 370 },
          ],
          addOns: [...milkSwap, extraShot],
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "cold-brews",
      name: "Cold brews & iced",
      description: "Steeped for 18 hours. Built for Mumbai afternoons.",
      items: [
        {
          id: "classic-cold-brew",
          name: "Classic cold brew",
          description: "Smooth, low-acid and served over a big ice cube. Add milk if you must.",
          price: 280,
          diet: "veg",
          tags: ["vegan", "gluten-free"],
          image: unsplash("1461023058943-07fcbe16d735", "Iced coffee with cream swirling into it in a tall glass", 800, 800),
          available: true,
        },
        {
          id: "tender-coconut-cold-brew",
          name: "Tender coconut cold brew",
          description: "Our cold brew poured over fresh tender coconut water. Light, nutty, and very hard to stop at one.",
          price: 340,
          diet: "veg",
          tags: ["bestseller", "vegan", "gluten-free"],
          image: unsplash("1517701604599-bb29b565090c", "An iced coffee in a tall glass on a wooden table", 1200, 1500),
          available: true,
        },
        {
          id: "kokum-espresso-tonic",
          name: "Kokum espresso tonic",
          description: "Tonic water, house kokum syrup, and a shot of espresso floated on top. Tart, fizzy, a little wild.",
          price: 320,
          diet: "veg",
          tags: ["new", "vegan", "gluten-free"],
          available: true,
        },
        {
          id: "vietnamese-iced-coffee",
          name: "Vietnamese iced coffee",
          description: "Strong drip coffee over condensed milk and crushed ice.",
          price: 300,
          diet: "veg",
          tags: ["gluten-free"],
          available: true,
        },
        {
          id: "iced-latte",
          name: "Iced latte",
          description: "Double shot over cold milk and ice. Add vanilla or hazelnut for ₹40.",
          price: 280,
          diet: "veg",
          tags: ["gluten-free"],
          variants: [
            { id: "regular", label: "Regular", price: 280 },
            { id: "large", label: "Large", price: 330 },
          ],
          addOns: [
            ...milkSwap,
            extraShot,
            { id: "vanilla", label: "Vanilla syrup", price: 40 },
            { id: "hazelnut", label: "Hazelnut syrup", price: 40 },
          ],
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "teas",
      name: "Teas",
      items: [
        {
          id: "cutting-masala-chai",
          name: "Masala chai",
          description: "Assam leaf boiled with ginger, cardamom and our own spice mix. Served in a kulhad.",
          price: 120,
          diet: "veg",
          tags: ["bestseller", "gluten-free"],
          variants: [
            { id: "cutting", label: "Cutting", price: 120 },
            { id: "full", label: "Full", price: 160 },
          ],
          available: true,
        },
        {
          id: "kashmiri-kahwa",
          name: "Kashmiri kahwa",
          description: "Green tea with saffron, cinnamon and crushed almonds. Served in a pot for one.",
          price: 180,
          diet: "veg",
          tags: ["vegan", "gluten-free"],
          image: unsplash("1564890369478-c89ca6d9cde9", "A white teapot and small cup on a wooden tray", 800, 800),
          available: true,
        },
        {
          id: "darjeeling-first-flush",
          name: "Darjeeling first flush",
          description: "Light, floral and muscatel. Brewed in a pot, no milk needed.",
          price: 240,
          diet: "veg",
          tags: ["vegan", "gluten-free"],
          image: unsplash("1576092768241-dec231879fc3", "Amber tea in a glass cup", 800, 800),
          available: true,
        },
        {
          id: "iced-hibiscus-lemongrass",
          name: "Iced hibiscus & lemongrass",
          description: "A ruby-red cooler with fresh lime and a little honey. Caffeine-free.",
          price: 220,
          diet: "veg",
          tags: ["gluten-free"],
          image: unsplash("1556679343-c7306c1976bc", "A tall glass of iced tea with lime slices", 800, 800),
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "breakfast",
      name: "All-day breakfast",
      description: "Served until the kitchen closes.",
      items: [
        {
          id: "parsi-akuri",
          name: "Parsi akuri on sourdough",
          description: "Soft, spiced scrambled eggs with green chilli, tomato and coriander, on our toasted sourdough.",
          price: 380,
          diet: "egg",
          tags: ["bestseller", "spicy"],
          available: true,
        },
        {
          id: "eggs-kejriwal",
          name: "Eggs Kejriwal",
          description: "The Bombay club classic: a fried egg over chilli cheese toast with a smear of mustard.",
          price: 360,
          diet: "egg",
          tags: ["spicy"],
          image: unsplash("1525351484163-7529414344d8", "A fried egg on toast with a runny yolk", 800, 800),
          available: true,
        },
        {
          id: "avocado-chilli-crisp-toast",
          name: "Avocado & chilli-crisp toast",
          description: "Smashed avocado, lime, pickled onion and house chilli crisp on sourdough.",
          price: 480,
          diet: "veg",
          tags: ["vegan", "spicy"],
          addOns: [{ id: "poached-egg", label: "Add a poached egg", price: 70 }],
          available: true,
        },
        {
          id: "jaggery-pancakes",
          name: "Eggless jaggery pancakes",
          description: "A thick, fluffy stack with jaggery syrup, whipped butter and seasonal fruit.",
          price: 420,
          diet: "veg",
          tags: ["bestseller"],
          image: unsplash("1506084868230-bb9d95c24759", "A stack of pancakes topped with blueberries", 1200, 1500),
          available: true,
        },
        {
          id: "chicken-keema-pav",
          name: "Chicken keema pav",
          description: "Slow-cooked minced chicken with peas and garam masala, two buttered pav, and a lemon wedge.",
          price: 440,
          diet: "nonveg",
          tags: ["spicy"],
          available: true,
        },
        {
          id: "granola-bowl",
          name: "House granola bowl",
          description: "Toasted oats, seeds and coconut with thick curd, honey and fresh fruit.",
          price: 360,
          diet: "veg",
          addOns: [{ id: "coconut-yoghurt", label: "Swap to coconut yoghurt", price: 60 }],
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "sandwiches",
      name: "Sandwiches",
      description: "On bread baked here every morning. Add fries for ₹120.",
      items: [
        {
          id: "bombay-masala-grilled",
          name: "Bombay masala grilled",
          description: "Spiced potato, beetroot, cucumber and green chutney, pressed till crisp. Our nod to the street-side classic.",
          price: 320,
          diet: "veg",
          tags: ["bestseller", "spicy"],
          image: unsplash("1528735602780-2552fd46c7af", "Grilled sandwich triangles stacked on a plate", 1200, 1500),
          addOns: [
            { id: "cheese", label: "Extra cheese", price: 60 },
            { id: "fries", label: "Side of fries", price: 120 },
          ],
          available: true,
        },
        {
          id: "paneer-tikka-melt",
          name: "Paneer tikka melt",
          description: "Tandoori paneer, pickled onions and mozzarella on sourdough, with mint mayo.",
          price: 420,
          diet: "veg",
          tags: ["spicy"],
          addOns: [{ id: "fries", label: "Side of fries", price: 120 }],
          available: true,
        },
        {
          id: "mushroom-brie",
          name: "Mushroom, brie & caramelised onion",
          description: "Garlic-roasted mushrooms, soft brie and sweet onions in toasted focaccia.",
          price: 460,
          diet: "veg",
          tags: ["new"],
          addOns: [{ id: "fries", label: "Side of fries", price: 120 }],
          available: true,
        },
        {
          id: "smoked-chicken-pesto",
          name: "Smoked chicken & pesto focaccia",
          description: "House-smoked chicken, basil pesto, roasted peppers and rocket.",
          price: 480,
          diet: "nonveg",
          addOns: [{ id: "fries", label: "Side of fries", price: 120 }],
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "pasta",
      name: "Pasta",
      description: "Available from 12 noon.",
      items: [
        {
          id: "aglio-olio",
          name: "Aglio olio",
          description: "Spaghetti with plenty of garlic, chilli flakes, olive oil and parsley. Simple and loud.",
          price: 460,
          diet: "veg",
          tags: ["vegan", "spicy"],
          addOns: [{ id: "mushrooms", label: "Add sautéed mushrooms", price: 80 }],
          available: true,
        },
        {
          id: "penne-arrabbiata",
          name: "Penne arrabbiata",
          description: "Slow-cooked tomato sauce with chilli and basil, finished with parmesan.",
          price: 480,
          diet: "veg",
          tags: ["spicy"],
          image: unsplash("1621996346565-e3dbc646d9a9", "Penne in a red tomato sauce on a white plate", 800, 800),
          available: true,
        },
        {
          id: "pesto-farfalle",
          name: "Pesto farfalle",
          description: "Basil and cashew pesto, blistered cherry tomatoes and toasted seeds.",
          price: 520,
          diet: "veg",
          image: unsplash("1473093295043-cdd812d0e601", "Farfalle with pesto and cherry tomatoes", 800, 800),
          available: true,
        },
        {
          id: "prawn-coconut-linguine",
          name: "Mangalorean prawn linguine",
          description: "Prawns in a coconut, curry leaf and kokum sauce, tossed with linguine. Coastal, creamy, a little fiery.",
          price: 640,
          diet: "nonveg",
          tags: ["new", "spicy"],
          available: true,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "desserts",
      name: "Desserts",
      items: [
        {
          id: "chocolate-cake",
          name: "Eggless dark chocolate cake",
          description: "Three layers of fudge-soft sponge with a salted ganache. Big enough to share. You won't want to.",
          price: 320,
          diet: "veg",
          tags: ["bestseller"],
          image: unsplash("1578985545062-69928b1d9587", "A chocolate layer cake with piped ganache", 800, 800),
          available: true,
        },
        {
          id: "tiramisu",
          name: "Tiramisu",
          description: "Mascarpone, cocoa, and savoiardi soaked in our espresso. Alcohol-free.",
          price: 380,
          diet: "egg",
          image: unsplash("1571877227200-a0d98ea607e9", "A slice of tiramisu dusted with cocoa", 800, 800),
          available: true,
        },
        {
          id: "filter-coffee-creme-brulee",
          name: "Filter-coffee crème brûlée",
          description: "Set custard infused with filter kaapi, under a crackling sugar crust.",
          price: 360,
          diet: "egg",
          tags: ["new", "gluten-free"],
          available: true,
        },
        {
          id: "alphonso-panna-cotta",
          name: "Alphonso panna cotta",
          description: "Vanilla panna cotta under a layer of Ratnagiri Alphonso purée.",
          price: 340,
          diet: "veg",
          tags: ["gluten-free"],
          available: false,
          availabilityNote: "Back with the mangoes in April",
        },
      ],
    },

    /* ------------------------------------------------------------ */
    {
      id: "bakery",
      name: "Bakery",
      description: "Baked here from 6 am. Best before noon, gone by evening.",
      items: [
        {
          id: "butter-croissant",
          name: "Butter croissant",
          description: "Three days of laminating for 81 flaky layers. Shatters properly.",
          price: 220,
          diet: "veg",
          tags: ["bestseller"],
          image: unsplash("1555507036-ab1f4038808a", "Golden croissants on a dark surface dusted with flour", 1200, 1500),
          available: true,
        },
        {
          id: "almond-croissant",
          name: "Almond croissant",
          description: "Twice-baked with frangipane and toasted flaked almonds.",
          price: 280,
          diet: "veg",
          available: true,
        },
        {
          id: "banana-walnut-bread",
          name: "Banana walnut bread",
          description: "A thick slice, toasted and served warm with salted butter.",
          price: 180,
          diet: "veg",
          available: true,
        },
        {
          id: "brown-butter-cookie",
          name: "Brown butter choc-chip cookie",
          description: "Crisp edges, gooey middle, flaky salt on top.",
          price: 150,
          diet: "veg",
          available: true,
        },
        {
          id: "sourdough-loaf",
          name: "Country sourdough loaf",
          description: "A 900 g loaf to take home. Naturally leavened over 36 hours. Order before 11 am for the same day.",
          price: 380,
          diet: "veg",
          tags: ["vegan"],
          image: unsplash("1509440159596-0249088772ff", "Crusty sourdough loaves dusted with flour", 800, 800),
          available: true,
        },
      ],
    },
  ],
};
