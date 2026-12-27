"use client";

import React from "react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { CategoryCard } from "@/components/commerce/CategoryCard";
import { SectionHeader } from "@/components/ui/section-header";

export function ShopByCategory() {
  return (
    <section id="shop-by-category" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={`${CATEGORIES.length} collections, ${PRODUCTS.length} essentials`}
          title="Shop by category"
          description="Every collection holds only what earns its place — considered pieces for home, desk, carry, and care."
          href="/categories"
          linkLabel="See all categories"
        />

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
