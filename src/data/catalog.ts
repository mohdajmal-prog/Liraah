export interface ProductSpec {
  material: string;
  dimensions: string;
  weight: string;
  warranty: string;
  care: string;
  origin: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  categorySlug: CategorySlug;
  categoryName: string;
  price: number; // stored in INR
  originalPrice?: number;
  badge?: "Best Seller" | "New" | "Trending" | "Limited";
  isTrending: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  image: string;
  colors: ProductColorOption[];
  highlights: string[];
  specs: ProductSpec;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  featuredLabel: string;
  itemCount: number;
}

export type CategorySlug =
  | "home-living"
  | "everyday-carry"
  | "desk-tech"
  | "wellness-care";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  featuredLabel: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  ageGroup: string;
  location: string;
  rating: number;
  productName: string;
  title: string;
  quote: string;
  verified: boolean;
}

export const CATEGORIES: Category[] = [
  {
    slug: "home-living",
    name: "Home & Living",
    tagline: "Practical essentials for every kitchen",
    description:
      "Durable stainless steel tiffin boxes, water bottles, cotton kitchen towels, and storage containers built for everyday Indian households.",
    image: "/images/product-flask.svg",
    featuredLabel: "Kitchen & Home",
    itemCount: 0,
  },
  {
    slug: "everyday-carry",
    name: "Everyday Carry",
    tagline: "Carry more, carry smarter",
    description:
      "Sturdy cotton tote bags, slim wallets, travel pouches, and utility bags made for school runs, market trips, and daily commutes.",
    image: "/images/product-tote.svg",
    featuredLabel: "Daily Carry",
    itemCount: 0,
  },
  {
    slug: "desk-tech",
    name: "Desk & Tech",
    tagline: "Keep your workspace tidy",
    description:
      "Affordable mobile stands, cable organisers, desk organisers, and notebooks that help students and professionals stay focused and clutter-free.",
    image: "/images/product-lamp.svg",
    featuredLabel: "Workspace",
    itemCount: 0,
  },
  {
    slug: "wellness-care",
    name: "Wellness & Care",
    tagline: "Simple daily self-care",
    description:
      "Neem wooden combs, soft cotton hand towels, reusable pouches, and personal care accessories for a calm and mindful daily routine.",
    image: "/images/product-handwash.svg",
    featuredLabel: "Self Care",
    itemCount: 0,
  },
];

// Computed after PRODUCTS so counts always match the catalog.

export const PRODUCTS: Product[] = [
  // ── HOME & LIVING ──────────────────────────────────────────────
  {
    id: "lrh-01",
    slug: "stainless-steel-lunch-box",
    name: "Stainless Steel Lunch Box",
    subtitle: "3-tier leak-proof tiffin with carry bag",
    description:
      "A sturdy 3-tier stainless steel tiffin box with a tight-fitting lid and a woven carry bag. Keeps food warm for up to 3 hours. Ideal for school, office, and travel.",
    categorySlug: "home-living",
    categoryName: "Home & Living",
    price: 299,
    originalPrice: 399,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/stainless-steel-lunch-box.webp",
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
    ],
    highlights: [
      "Food-grade 304 stainless steel, no rust or odour",
      "3 separate compartments keep dishes from mixing",
      "Includes a woven cotton carry bag",
    ],
    specs: {
      material: "304 Food-Grade Stainless Steel",
      dimensions: "3 tiers · 18 × 12 cm",
      weight: "480 g",
      warranty: "6-Month Manufacturing Warranty",
      care: "Hand wash with mild soap; do not microwave",
      origin: "Made in Tamil Nadu",
    },
  },
  {
    id: "lrh-02",
    slug: "stainless-steel-water-bottle",
    name: "Stainless Steel Water Bottle",
    subtitle: "1-litre single-wall everyday bottle",
    description:
      "A lightweight 1-litre stainless steel water bottle with a wide mouth and a secure screw cap. Perfect for school, gym, and office use. Easy to clean and long-lasting.",
    categorySlug: "home-living",
    categoryName: "Home & Living",
    price: 199,
    originalPrice: 249,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/stainless-steel-water-bottle.png",
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Green", hex: "#026E01" },
    ],
    highlights: [
      "BPA-free food-grade stainless steel",
      "Wide mouth for easy filling and cleaning",
      "Leak-proof screw cap with carry loop",
    ],
    specs: {
      material: "304 Stainless Steel",
      dimensions: "1000 ml · 28 × 7 cm",
      weight: "220 g",
      warranty: "6-Month Manufacturing Warranty",
      care: "Hand wash recommended",
      origin: "Made in India",
    },
  },
  {
    id: "lrh-03",
    slug: "cotton-kitchen-towels",
    name: "Cotton Kitchen Towels",
    subtitle: "Pack of 3 absorbent woven towels",
    description:
      "A set of 3 soft, absorbent cotton kitchen towels with a traditional woven stripe pattern. Quick-drying and durable for everyday kitchen use.",
    categorySlug: "home-living",
    categoryName: "Home & Living",
    price: 149,
    originalPrice: 199,
    badge: "New",
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    image: "/images/cotton-kitchen-towels.png",
    colors: [
      { name: "White & Green", hex: "#026E01" },
      { name: "White & Blue", hex: "#1A4A8A" },
    ],
    highlights: [
      "100% pure cotton, soft and highly absorbent",
      "Traditional woven stripe design",
      "Machine washable, gets softer with every wash",
    ],
    specs: {
      material: "100% Cotton",
      dimensions: "45 × 65 cm each",
      weight: "180 g (set of 3)",
      warranty: "No defects on delivery",
      care: "Machine wash cold; tumble dry low",
      origin: "Woven in Karur, Tamil Nadu",
    },
  },

  // ── EVERYDAY CARRY ─────────────────────────────────────────────
  {
    id: "lrh-04",
    slug: "cotton-tote-bag",
    name: "Cotton Tote Bag",
    subtitle: "Natural 12oz canvas everyday shopping bag",
    description:
      "A sturdy natural cotton tote bag with reinforced stitching and long handles. Folds flat for easy storage. Ideal for grocery shopping, market visits, and daily errands.",
    categorySlug: "everyday-carry",
    categoryName: "Everyday Carry",
    price: 99,
    originalPrice: 149,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/cotton-tote-bag.png",
    colors: [
      { name: "Natural", hex: "#E8DCC8" },
      { name: "Green", hex: "#026E01" },
    ],
    highlights: [
      "Holds up to 8 kg with reinforced double-stitched handles",
      "Folds flat to fit in any bag or pocket",
      "Reusable alternative to single-use plastic bags",
    ],
    specs: {
      material: "12oz Natural Cotton Canvas",
      dimensions: "38 × 42 cm",
      weight: "120 g",
      warranty: "No defects on delivery",
      care: "Machine wash cold; air dry",
      origin: "Made in Tamil Nadu",
    },
  },
  {
    id: "lrh-05",
    slug: "slim-bifold-wallet",
    name: "Slim Bifold Wallet",
    subtitle: "Compact canvas wallet with card slots",
    description:
      "A slim, lightweight bifold wallet with 4 card slots and a main cash compartment. Made from durable canvas with a clean minimal design. Fits easily in any pocket.",
    categorySlug: "everyday-carry",
    categoryName: "Everyday Carry",
    price: 149,
    originalPrice: 199,
    badge: "New",
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    image: "/images/slim-bifold-wallet.png",
    colors: [
      { name: "Olive Green", hex: "#4A5A3A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    highlights: [
      "4 card slots plus a full-length cash pocket",
      "Slim profile — no bulk in your pocket",
      "Durable canvas with reinforced stitching",
    ],
    specs: {
      material: "Canvas with Cotton Lining",
      dimensions: "11 × 9 cm (folded)",
      weight: "45 g",
      warranty: "No defects on delivery",
      care: "Wipe clean with a damp cloth",
      origin: "Made in India",
    },
  },
  {
    id: "lrh-06",
    slug: "travel-pouch",
    name: "Travel Pouch",
    subtitle: "Zippered cotton pouch for toiletries",
    description:
      "A compact zippered cotton pouch for organising toiletries, chargers, stationery, or small accessories. Lightweight and easy to pack inside any bag.",
    categorySlug: "everyday-carry",
    categoryName: "Everyday Carry",
    price: 99,
    originalPrice: 149,
    badge: "Trending",
    isTrending: true,
    isBestSeller: false,
    isNewArrival: false,
    inStock: true,
    image: "/images/travel-pouch.png",
    colors: [
      { name: "Natural", hex: "#E8DCC8" },
      { name: "Sage Green", hex: "#94B49F" },
    ],
    highlights: [
      "Smooth zip closure keeps contents secure",
      "Fits toiletries, cables, stationery, and small items",
      "Lightweight and easy to pack",
    ],
    specs: {
      material: "Cotton Canvas with Zip",
      dimensions: "20 × 14 cm",
      weight: "60 g",
      warranty: "No defects on delivery",
      care: "Hand wash with mild soap; air dry",
      origin: "Made in Tamil Nadu",
    },
  },

  // ── DESK & TECH ────────────────────────────────────────────────
  {
    id: "lrh-07",
    slug: "mobile-phone-stand",
    name: "Mobile Phone Stand",
    subtitle: "Adjustable foldable desk holder",
    description:
      "A lightweight adjustable phone stand that holds your mobile at a comfortable viewing angle for video calls, watching content, or following recipes. Folds flat for easy storage.",
    categorySlug: "desk-tech",
    categoryName: "Desk & Tech",
    price: 149,
    originalPrice: 199,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/mobile-phone-stand.png",
    colors: [
      { name: "Black", hex: "#1A1A1A" },
      { name: "White", hex: "#F5F5F5" },
    ],
    highlights: [
      "Compatible with all smartphones and small tablets",
      "Adjustable angle for portrait and landscape viewing",
      "Non-slip rubber base keeps it stable on any surface",
    ],
    specs: {
      material: "ABS Plastic with Rubber Grip",
      dimensions: "9 × 7 × 10 cm (open)",
      weight: "85 g",
      warranty: "3-Month Manufacturing Warranty",
      care: "Wipe clean with a dry cloth",
      origin: "Made in India",
    },
  },
  {
    id: "lrh-08",
    slug: "cable-organiser-set",
    name: "Cable Organiser Set",
    subtitle: "Pack of 10 reusable velcro cable ties",
    description:
      "A set of 10 reusable velcro cable ties in assorted sizes. Keeps charging cables, earphones, and USB wires neatly bundled and tangle-free on your desk or in your bag.",
    categorySlug: "desk-tech",
    categoryName: "Desk & Tech",
    price: 79,
    originalPrice: 99,
    badge: "New",
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    image: "/images/cable-organiser-set.png",
    colors: [
      { name: "Black", hex: "#1A1A1A" },
      { name: "Mixed", hex: "#026E01" },
    ],
    highlights: [
      "Reusable velcro — wrap, unwrap, and reuse endlessly",
      "10 ties in 3 sizes for different cable thicknesses",
      "Works for USB cables, earphones, extension cords",
    ],
    specs: {
      material: "Velcro Nylon",
      dimensions: "Small: 15 cm · Medium: 20 cm · Large: 30 cm",
      weight: "40 g (set of 10)",
      warranty: "No defects on delivery",
      care: "Wipe clean with a damp cloth",
      origin: "Made in India",
    },
  },
  {
    id: "lrh-09",
    slug: "a5-ruled-notebook",
    name: "A5 Ruled Notebook",
    subtitle: "200-page thick paper everyday notebook",
    description:
      "A sturdy A5 ruled notebook with 200 pages of 80 GSM paper. Smooth writing surface suitable for pen, pencil, and gel ink. Ideal for students, professionals, and daily journaling.",
    categorySlug: "desk-tech",
    categoryName: "Desk & Tech",
    price: 99,
    originalPrice: 129,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/a5-ruled-notebook.png",
    colors: [
      { name: "Green", hex: "#026E01" },
      { name: "Blue", hex: "#1A4A8A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    highlights: [
      "200 pages of 80 GSM smooth ruled paper",
      "Sturdy hard cover with elastic closure band",
      "Bookmark ribbon included",
    ],
    specs: {
      material: "80 GSM Paper · Hard Cover",
      dimensions: "A5 · 21 × 14.8 cm",
      weight: "280 g",
      warranty: "No defects on delivery",
      care: "Keep away from moisture",
      origin: "Made in India",
    },
  },

  // ── WELLNESS & CARE ────────────────────────────────────────────
  {
    id: "lrh-10",
    slug: "neem-wooden-comb",
    name: "Neem Wooden Comb",
    subtitle: "Wide-tooth anti-static hair comb",
    description:
      "A hand-finished neem wood wide-tooth comb that reduces static, detangles gently, and distributes natural hair oils evenly. Suitable for all hair types including thick and curly hair.",
    categorySlug: "wellness-care",
    categoryName: "Wellness & Care",
    price: 79,
    originalPrice: 99,
    badge: "Best Seller",
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    image: "/images/neem-wooden-comb.png",
    colors: [
      { name: "Natural Wood", hex: "#A0784A" },
    ],
    highlights: [
      "Natural neem wood — anti-bacterial and anti-fungal",
      "Wide teeth reduce breakage and detangle gently",
      "No static, no plastic — safe for daily use",
    ],
    specs: {
      material: "Natural Neem Wood",
      dimensions: "18 × 4 cm",
      weight: "35 g",
      warranty: "No defects on delivery",
      care: "Wipe clean with a dry cloth; do not soak in water",
      origin: "Handcrafted in Tamil Nadu",
    },
  },
  {
    id: "lrh-11",
    slug: "cotton-hand-towels",
    name: "Cotton Hand Towels",
    subtitle: "Pack of 4 soft absorbent face towels",
    description:
      "A set of 4 soft, lightweight cotton hand towels with a clean woven border. Quick-drying and gentle on skin. Suitable for face, hands, and gym use.",
    categorySlug: "wellness-care",
    categoryName: "Wellness & Care",
    price: 199,
    originalPrice: 249,
    badge: "New",
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    image: "/images/cotton-hand-towels.png",
    colors: [
      { name: "White", hex: "#F5F5F5" },
      { name: "Sage Green", hex: "#94B49F" },
    ],
    highlights: [
      "100% soft cotton, gentle on all skin types",
      "Quick-drying and highly absorbent",
      "Machine washable, gets softer with every wash",
    ],
    specs: {
      material: "100% Cotton",
      dimensions: "30 × 50 cm each",
      weight: "240 g (set of 4)",
      warranty: "No defects on delivery",
      care: "Machine wash cold; tumble dry low",
      origin: "Woven in Karur, Tamil Nadu",
    },
  },
  {
    id: "lrh-12",
    slug: "reusable-cotton-pouch",
    name: "Reusable Cotton Pouch",
    subtitle: "Drawstring storage bag for daily essentials",
    description:
      "A simple, durable cotton drawstring pouch for storing personal care items, jewellery, coins, or small accessories. Lightweight and easy to carry in any bag.",
    categorySlug: "wellness-care",
    categoryName: "Wellness & Care",
    price: 79,
    originalPrice: 99,
    badge: "Trending",
    isTrending: true,
    isBestSeller: false,
    isNewArrival: false,
    inStock: true,
    image: "/images/reusable-cotton-pouch.png",
    colors: [
      { name: "Natural", hex: "#E8DCC8" },
      { name: "Green", hex: "#026E01" },
    ],
    highlights: [
      "Soft cotton with a secure drawstring closure",
      "Reusable and washable — zero waste alternative",
      "Fits jewellery, coins, personal care items, and more",
    ],
    specs: {
      material: "100% Cotton",
      dimensions: "15 × 20 cm",
      weight: "30 g",
      warranty: "No defects on delivery",
      care: "Hand wash with mild soap; air dry",
      origin: "Made in Tamil Nadu",
    },
  },
];

// Dynamically computed — always accurate regardless of catalog changes
export function getCategoryItemCount(slug: CategorySlug): number {
  return PRODUCTS.filter((p) => p.categorySlug === slug).length;
}

CATEGORIES.forEach((category) => {
  category.itemCount = getCategoryItemCount(category.slug);
});

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    author: "Priya Sundaram",
    ageGroup: "Age 34 · Teacher",
    location: "Chennai",
    rating: 5,
    productName: "Stainless Steel Lunch Box",
    title: "Perfect tiffin for school and office",
    quote:
      "I pack lunch for my husband and daughter every day. This tiffin box is sturdy, leak-proof, and easy to clean. The carry bag is a nice bonus.",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Karthik Rajan",
    ageGroup: "Age 22 · College Student",
    location: "Coimbatore",
    rating: 5,
    productName: "A5 Ruled Notebook",
    title: "Great quality for the price",
    quote:
      "The paper is thick and smooth. My gel pen does not bleed through. I have already ordered two more for my classmates.",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Meenakshi Iyer",
    ageGroup: "Age 48 · Homemaker",
    location: "Madurai",
    rating: 5,
    productName: "Cotton Kitchen Towels",
    title: "Soft and very absorbent",
    quote:
      "I bought these to replace paper towels in my kitchen. They wash well and dry quickly. The woven stripe pattern looks neat too.",
    verified: true,
  },
  {
    id: "rev-4",
    author: "Arun Selvam",
    ageGroup: "Age 29 · Software Engineer",
    location: "Tirunelveli",
    rating: 5,
    productName: "Mobile Phone Stand",
    title: "Solid and stable on my desk",
    quote:
      "I use this for video calls and watching tutorials while I work. It holds my phone at a perfect angle and does not slip at all.",
    verified: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((product) => product.categorySlug === slug);
}
