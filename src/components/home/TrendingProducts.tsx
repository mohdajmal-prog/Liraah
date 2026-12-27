"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";

export function TrendingProducts() {
  const trending = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <SectionHeader
            eyebrow="Most viewed this week"
            title="Trending now"
            description="Everyday icons loved for their thoughtful materials, durability, and fair pricing."
          />
          <Reveal delay={0.1} className="shrink-0 self-start sm:self-auto">
            <Link
              href="/shop"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
            >
              <span>View full catalog</span>
              <ArrowRight className="h-4 w-4 text-[#047857] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {trending.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
