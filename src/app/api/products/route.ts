import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/data/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").trim().toLowerCase();
  const category = (searchParams.get("category") || "").trim().toLowerCase();
  const filter = (searchParams.get("filter") || "").trim().toLowerCase();

  let results = PRODUCTS;

  if (category && category !== "all") {
    results = results.filter((p) => p.categorySlug === category);
  }

  if (filter === "trending") {
    results = results.filter((p) => p.isTrending);
  } else if (filter === "best-sellers") {
    results = results.filter((p) => p.isBestSeller);
  } else if (filter === "new-arrivals") {
    results = results.filter((p) => p.isNewArrival);
  }

  if (query) {
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    source: "product-catalog",
    count: results.length,
    products: results,
  });
}
