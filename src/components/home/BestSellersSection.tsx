"use client";

import React from "react";
import Image from "next/image";
import { Eye, ShoppingBag, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/motion";
import { useStore } from "@/context/StoreContext";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";

export function BestSellersSection() {
  const { addToCart, openQuickView, currency } = useStore();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
  const spotlight = bestSellers[1] ?? bestSellers[0];
  const others = bestSellers.filter((p) => p.id !== spotlight?.id).slice(0, 3);
  const discount = spotlight
    ? getDiscountPercentage(spotlight.price, spotlight.originalPrice)
    : null;

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-emerald-radial opacity-70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chosen most often"
          title="Best sellers"
          description="The pieces our customers come back for, and buy again for family."
          href="/best-sellers"
          linkLabel="See all best sellers"
        />

        {spotlight && (
          <Reveal className="mt-9 sm:mt-12" y={26}>
            <div className="overflow-hidden rounded-[1.75rem] border border-[#E2E8F0] bg-white shadow-[0_36px_80px_-52px_rgba(6,78,59,0.5)] sm:rounded-[2rem]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-gradient-soft lg:col-span-6 lg:aspect-auto lg:min-h-[440px]">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_45%,rgba(16,185,129,0.18),transparent_72%)]"
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#064E3B] backdrop-blur-sm sm:left-7 sm:top-7">
                    <Sparkles className="h-3.5 w-3.5 text-[#047857]" />
                    Customer favourite
                  </span>
                  <Image
                    src={spotlight.image}
                    alt={spotlight.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] sm:p-16"
                  />
                </div>

                <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:col-span-6 lg:p-12">
                  <div>
                    <p className="text-sm font-semibold text-[#047857]">
                      {spotlight.categoryName}
                    </p>
                    <h3 className="mt-2 font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#064E3B] sm:text-[2.4rem]">
                      {spotlight.name}
                    </h3>
                    <p className="mt-3.5 max-w-[48ch] text-[15px] leading-relaxed text-[#64748B] sm:text-base">
                      {spotlight.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-[#064E3B]">
                      {formatPrice(spotlight.price, currency)}
                    </span>
                    {spotlight.originalPrice && (
                      <span className="text-base text-[#64748B] line-through">
                        {formatPrice(spotlight.originalPrice, currency)}
                      </span>
                    )}
                    {discount && (
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857]">
                        Save {discount}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => addToCart(spotlight, 1)}
                      className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-emerald-gradient px-7 text-[15px] font-semibold text-white shadow-[0_16px_32px_-18px_rgba(4,120,87,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-16px_rgba(4,120,87,0.7)] active:translate-y-0 active:scale-[0.98]"
                    >
                      <ShoppingBag className="h-4.5 w-4.5" />
                      <span>Add to bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openQuickView(spotlight)}
                      className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 text-[15px] font-semibold text-[#064E3B] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-[#ECFDF5] active:scale-[0.98]"
                    >
                      <Eye className="h-4 w-4 text-[#047857]" />
                      <span>Quick view</span>
                    </button>
                  </div>

                  <p className="text-sm text-[#64748B]">
                    Free delivery over ₹1,999 · 30-day easy returns
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-5">
          {others.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index + 1} featured />
          ))}
        </div>
      </div>
    </section>
  );
}
