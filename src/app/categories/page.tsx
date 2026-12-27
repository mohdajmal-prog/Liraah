"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryItemCount,
  type CategorySlug,
} from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const [activeSlug, setActiveSlug] = useState<CategorySlug>("home-living");

  const activeCategory =
    CATEGORIES.find((c) => c.slug === activeSlug) ?? CATEGORIES[0];
  const categoryProducts = PRODUCTS.filter(
    (p) => p.categorySlug === activeCategory.slug
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 sm:pb-16">
      <PageHeader
        eyebrow="Smart product discovery"
        eyebrowIcon={<Compass className="h-3.5 w-3.5 text-[#047857]" />}
        title="Browse by space & purpose"
        description="Select any collection below to preview its signature essentials and discover the right match for your home, workspace, or daily routine."
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        {/* Interactive category selector */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const isSelected = category.slug === activeSlug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveSlug(category.slug)}
                aria-pressed={isSelected}
                className={cn(
                  "group flex cursor-pointer items-center gap-3 rounded-[1.35rem] border p-3 text-left transition-all duration-300 active:scale-[0.98] sm:gap-4 sm:p-4",
                  isSelected
                    ? "border-[#047857] bg-[#ECFDF5] shadow-[0_16px_36px_-26px_rgba(4,120,87,0.6)]"
                    : "border-[#E2E8F0] bg-white hover:-translate-y-0.5 hover:border-[#A7F3D0] hover:shadow-[0_18px_36px_-28px_rgba(6,78,59,0.4)]"
                )}
              >
                <div
                  className={cn(
                    "relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border transition-colors sm:h-16 sm:w-16 sm:rounded-2xl",
                    isSelected
                      ? "border-white bg-white"
                      : "border-[#E2E8F0] bg-emerald-gradient-soft"
                  )}
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="64px"
                    className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                    {category.featuredLabel}
                  </p>
                  <h2 className="mt-0.5 font-display text-sm font-bold leading-tight tracking-[-0.015em] text-[#064E3B] sm:text-base">
                    {category.name}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#64748B] sm:text-xs">
                    {getCategoryItemCount(category.slug)} items
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected category spotlight & products */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-[#E2E8F0] bg-white shadow-[0_36px_80px_-56px_rgba(6,78,59,0.45)] lg:grid-cols-12">
              <div className="order-2 space-y-4 p-6 sm:p-10 lg:order-1 lg:col-span-7 lg:p-12">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  {activeCategory.tagline}
                </p>
                <h2 className="font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#064E3B] sm:text-[2.4rem]">
                  {activeCategory.name}
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#64748B] sm:text-base">
                  {activeCategory.description}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-medium text-[#064E3B]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                    Tested materials
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                    Easy-to-read care guides
                  </span>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/shop?category=${activeCategory.slug}`}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-emerald-gradient px-7 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Shop {activeCategory.name}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative order-1 aspect-[4/3] w-full overflow-hidden bg-emerald-gradient-soft lg:order-2 lg:col-span-5 lg:aspect-auto lg:min-h-[360px]">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_45%,rgba(16,185,129,0.18),transparent_72%)]"
                  aria-hidden="true"
                />
                <Image
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain p-10 sm:p-14"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {categoryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
