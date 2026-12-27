import { PRODUCTS, CATEGORIES, type Product } from "@/data/catalog";

/** Compact product summary sent to the AI — no invented fields */
export interface CatalogProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  inStock: boolean;
  slug: string;
}

export function getCatalogProducts(): CatalogProduct[] {
  return PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    subtitle: p.subtitle,
    description: p.description,
    categorySlug: p.categorySlug,
    categoryName: p.categoryName,
    price: p.price,
    originalPrice: p.originalPrice,
    badge: p.badge,
    inStock: p.inStock,
    slug: p.slug,
  }));
}

/** Resolve product IDs returned by AI against the real catalogue */
export function resolveProductIds(ids: string[]): Product[] {
  return ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);
}

/** Build a compact system-prompt catalogue string */
export function buildCatalogContext(): string {
  const products = getCatalogProducts();
  const lines = products.map(
    (p) =>
      `[${p.id}] ${p.name} | ${p.categoryName} | ₹${p.price}${p.originalPrice ? ` (was ₹${p.originalPrice})` : ""} | ${p.inStock ? "In Stock" : "Out of Stock"} | ${p.subtitle}`
  );

  const categoryList = CATEGORIES.map((c) => `${c.name}: ${c.tagline}`).join("; ");

  return `You are LIRAAH AI, a helpful personal shopping assistant for LIRAAH — an Indian e-commerce store selling affordable everyday essentials.

CATEGORIES: ${categoryList}

PRODUCT CATALOGUE (${products.length} products):
${lines.join("\n")}

RULES:
- Only recommend products from the catalogue above using their exact IDs.
- Never invent product names, prices, or availability.
- Always mention the price in ₹ (Indian Rupees).
- If no products match, say so honestly and suggest alternatives.
- Be friendly, concise, and helpful.
- When recommending products, always include their IDs in the recommendedProductIds array.
- For comparisons, include IDs in comparisonProductIds.
- Keep responses short and conversational.
- Ask follow-up questions when the customer's need is unclear.`;
}
