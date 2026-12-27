"use client";

import React, { Suspense, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  HeartPulse,
  Home,
  Laptop,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryItemCount,
  type CategorySlug,
} from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { EmptyState, ResetFiltersButton } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "discount";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "discount", label: "Biggest discount" },
];

const allCategories = [
  { slug: "all" as const, name: "All", count: PRODUCTS.length },
  ...CATEGORIES.map((c) => ({
    slug: c.slug,
    name: c.name,
    count: getCategoryItemCount(c.slug),
  })),
];

function CategoryIcon({ slug }: { slug: string }) {
  if (slug === "home-living") return <Home className="h-4 w-4" />;
  if (slug === "everyday-carry") return <ShoppingBag className="h-4 w-4" />;
  if (slug === "desk-tech") return <Laptop className="h-4 w-4" />;
  if (slug === "wellness-care") return <HeartPulse className="h-4 w-4" />;
  return null;
}

function ShopCatalogView({
  initialCategory,
  initialQuery,
  initialSort,
}: {
  initialCategory: CategorySlug | "all";
  initialQuery: string;
  initialSort: SortKey;
}) {
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        list.sort(
          (a, b) =>
            (b.originalPrice ? b.originalPrice - b.price : 0) -
            (a.originalPrice ? a.originalPrice - a.price : 0)
        );
        break;
      default:
        break;
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const reset = useCallback(() => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setSortMenuOpen(false);
  }, []);

  const isFiltered =
    selectedCategory !== "all" || searchQuery.trim() !== "" || sortBy !== "featured";

  const activeCategoryName =
    selectedCategory === "all"
      ? "All essentials"
      : allCategories.find((c) => c.slug === selectedCategory)?.name ?? "All essentials";

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1360px] px-3 pb-6 sm:px-6 sm:py-10 lg:px-8 lg:pb-10 lg:pt-1">
        {/* Page header */}
        <div className="relative -mx-3 overflow-hidden px-5 pb-7 pt-8 sm:mx-0 sm:rounded-[2rem] sm:px-10 sm:pb-9 sm:pt-11 lg:px-12 lg:pt-12">
          <div
            className="pointer-events-none absolute inset-0 bg-emerald-radial"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#10B981]/12 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[620px] space-y-2.5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                The collection
              </p>
              <h1 className="font-display text-[2.15rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#064E3B] sm:text-5xl lg:text-[3.4rem]">
                {activeCategoryName}
              </h1>
              <p className="text-[15px] leading-relaxed text-[#64748B] sm:text-lg">
                Practical, considered things for everyday living.
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white/80 px-5 py-4 shadow-[0_16px_40px_-30px_rgba(6,78,59,0.4)] backdrop-blur-sm lg:flex">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-medium text-[#64748B]">Showing</p>
                <p className="text-lg font-bold tracking-[-0.02em] text-[#064E3B]">
                  {filteredProducts.length}{" "}
                  <span className="text-sm font-medium text-[#64748B]">
                    of {PRODUCTS.length} products
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Category scroll rail */}
        <div className="-mx-3 mt-5 sm:mx-0">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="scrollbar-none flex items-center gap-2 overflow-x-auto px-3 pb-1 sm:px-0 lg:gap-2.5"
          >
            {allCategories.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition-all duration-300 active:scale-[0.97] lg:px-4.5",
                    isActive
                      ? "bg-emerald-gradient font-semibold text-white shadow-[0_14px_28px_-16px_rgba(4,120,87,0.8)]"
                      : "border border-[#E2E8F0] bg-white font-medium text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
                  )}
                >
                  {cat.slug !== "all" && <CategoryIcon slug={cat.slug} />}
                  <span>{cat.name}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    )}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search + Sort */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Filter products by keyword"
              className="h-12 w-full rounded-full border border-[#E2E8F0] bg-white pl-11 pr-12 text-[15px] text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] placeholder:text-[#64748B] transition-[border-color,box-shadow] focus:border-[#047857]/50 focus:outline-none focus:ring-4 focus:ring-[#047857]/10"
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#ECFDF5] hover:text-[#064E3B]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden h-12 shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-colors focus-within:border-[#047857]/50 focus-within:ring-4 focus-within:ring-[#047857]/10 sm:inline-flex lg:w-[220px]">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#047857]" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-full w-full cursor-pointer bg-transparent text-sm font-medium text-[#064E3B] focus:outline-none"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mobile sort dropdown */}
        <div className="mt-3 sm:hidden">
          <div className="relative">
            <button
              type="button"
              aria-expanded={sortMenuOpen}
              aria-controls="featured-sort-options"
              onClick={() => setSortMenuOpen((open) => !open)}
              className="flex h-12 w-full items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 text-left shadow-[0_1px_2px_rgba(6,78,59,0.04)]"
            >
              <SlidersHorizontal className="h-4.5 w-4.5 text-[#047857]" />
              <span className="text-[15px] font-semibold text-[#064E3B]">
                {SORT_OPTIONS.find((option) => option.value === sortBy)?.label}
              </span>
              <ChevronDown
                className={cn(
                  "ml-auto h-4.5 w-4.5 text-[#64748B] transition-transform duration-300",
                  sortMenuOpen && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence>
              {sortMenuOpen && (
                <motion.div
                  id="featured-sort-options"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-x-0 top-full z-20 mt-2 origin-top overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_24px_50px_-24px_rgba(6,78,59,0.35)]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={sortBy === option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setSortMenuOpen(false);
                      }}
                      className={cn(
                        "w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors",
                        sortBy === option.value
                          ? "bg-[#ECFDF5] text-[#064E3B]"
                          : "text-[#064E3B] hover:bg-[#F8FAFC]"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Result count + active filter summary */}
        <div className="mt-4 flex items-center justify-between gap-3 text-sm text-[#64748B] lg:mt-3">
          <p aria-live="polite" className="font-semibold text-[#064E3B]">
            {filteredProducts.length === PRODUCTS.length
              ? `${PRODUCTS.length} products`
              : `${filteredProducts.length} of ${PRODUCTS.length} products`}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-[#047857] transition-colors hover:bg-[#ECFDF5]"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : (
            <span className="hidden text-sm sm:block">
              Sort by{" "}
              <span className="font-semibold text-[#064E3B]">
                {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
              </span>
            </span>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No products matched"
            description="Try a different keyword, category, or sort order."
            action={<ResetFiltersButton onReset={reset} />}
          />
        ) : (
          <motion.div
            layout
            className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom padding for mobile nav bar */}
        <div className="h-16 sm:hidden" aria-hidden="true" />
      </div>
    </div>
  );
}

function ShopCatalogParamsBridge() {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category") as CategorySlug | null;
  const initialCategory: CategorySlug | "all" =
    paramCat && CATEGORIES.some((c) => c.slug === paramCat) ? paramCat : "all";
  const initialQuery = searchParams.get("q") || "";
  const paramSort = searchParams.get("sort");
  const initialSort: SortKey =
    paramSort === "price-asc" || paramSort === "price-desc" || paramSort === "discount"
      ? paramSort
      : "featured";

  return (
    <ShopCatalogView
      key={`${initialCategory}:${initialQuery}:${initialSort}`}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
      initialSort={initialSort}
    />
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="h-10 w-56 animate-pulse rounded-full bg-[#ECFDF5]" />
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-2xl bg-[#F1F5F9]" />
            ))}
          </div>
        </div>
      }
    >
      <ShopCatalogParamsBridge />
    </Suspense>
  );
}
