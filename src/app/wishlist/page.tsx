"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageHeader } from "@/components/ui/page-header";

export default function WishlistPage() {
  const { wishlistProducts } = useStore();

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 sm:pb-16">
      <PageHeader
        eyebrow="Saved locally"
        eyebrowIcon={<Heart className="h-3.5 w-3.5 fill-[#047857] text-[#047857]" />}
        title={`Your wishlist (${wishlistProducts.length})`}
        description="Save products to revisit, compare specifications, or add to your shopping bag anytime."
        action={
          <Link
            href="/shop"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#064E3B] shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
          >
            <span>Continue shopping</span>
            <ArrowRight className="h-4 w-4 text-[#047857] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {wishlistProducts.length === 0 ? (
          <div className="space-y-4 rounded-[1.5rem] border border-[#E2E8F0] bg-white p-10 text-center shadow-[0_24px_60px_-48px_rgba(6,78,59,0.4)] sm:p-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#064E3B]">
              Your wishlist is currently empty
            </h2>
            <p className="mx-auto max-w-md text-base text-[#64748B]">
              Tap the heart icon on any product across LIRAAH to save it here.
            </p>
            <Link
              href="/shop"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-emerald-gradient px-7 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5"
            >
              <span>Explore collection</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {wishlistProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
