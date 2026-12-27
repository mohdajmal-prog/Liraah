"use client";

import React from "react";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { SectionHeader } from "@/components/ui/section-header";

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Just added to the shelf"
          title="New arrivals"
          description="The latest additions for calm homes, focused desks, and daily carry."
          href="/new-arrivals"
          linkLabel="See all new arrivals"
        />

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
