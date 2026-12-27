"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  GitCompareArrows,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { Product } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice, getDiscountPercentage } from "@/lib/utils";
import { Reveal } from "@/components/ui/motion";

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    setCompareOpen,
    currency,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const discount = getDiscountPercentage(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  const handleAddToBag = () => {
    addToCart(product, quantity, selectedColor);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="bg-[#F8FAFC] py-7 pb-24 sm:py-10 sm:pb-16">
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:space-y-18 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-[#64748B]"
        >
          <Link href="/" className="transition-colors hover:text-[#064E3B]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
          <Link href="/shop" className="transition-colors hover:text-[#064E3B]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
          <Link
            href={`/shop?category=${product.categorySlug}`}
            className="transition-colors hover:text-[#064E3B]"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
          <span className="font-semibold text-[#064E3B]">{product.name}</span>
        </nav>

        {/* Product Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Studio Image */}
          <div className="lg:col-span-7">
            <div className="group relative aspect-square w-full overflow-hidden rounded-[1.75rem] border border-[#E2E8F0] bg-emerald-gradient-soft shadow-[0_36px_80px_-52px_rgba(6,78,59,0.45)] sm:rounded-[2.25rem]">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_42%,rgba(16,185,129,0.16),transparent_72%)]"
                aria-hidden="true"
              />
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                loading="eager"
                fetchPriority="high"
                className="object-contain p-10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:p-16"
              />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                {discount && (
                  <span className="inline-flex items-center rounded-full bg-emerald-gradient px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_22px_-12px_rgba(4,120,87,0.8)]">
                    Save {discount}%
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex items-center rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#064E3B] backdrop-blur-sm">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Info & Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#047857]">
                  {product.categoryName}
                </span>
                {product.badge && (
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#064E3B]">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#064E3B] sm:text-[2.6rem]">
                {product.name}
              </h1>

              <p className="text-[17px] text-[#64748B]">{product.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 border-y border-[#E2E8F0] py-5">
              <span className="text-[2rem] font-bold leading-none tracking-[-0.03em] text-[#064E3B]">
                {formatPrice(product.price, currency)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-[#64748B] line-through">
                  {formatPrice(product.originalPrice, currency)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#065F46]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                In stock
              </span>
            </div>

            <p className="text-[15px] leading-relaxed text-[#64748B] sm:text-base">
              {product.description}
            </p>

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-[#64748B]">
                  Finish:{" "}
                  <span className="font-semibold text-[#064E3B]">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 active:scale-[0.97]",
                        selectedColor === color.name
                          ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B] shadow-[0_8px_18px_-14px_rgba(4,120,87,0.7)]"
                          : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#A7F3D0] hover:text-[#064E3B]"
                      )}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Primary Buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex h-13 items-center justify-between rounded-full border border-[#E2E8F0] bg-white px-2 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-90"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-base font-bold tabular-nums text-[#064E3B]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-90"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <motion.button
                  type="button"
                  onClick={handleAddToBag}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "flex h-13 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 text-base font-semibold text-white transition-all duration-300",
                    justAdded
                      ? "bg-[#065F46] shadow-[0_16px_32px_-18px_rgba(4,120,87,0.8)]"
                      : "bg-emerald-gradient shadow-[0_18px_36px_-18px_rgba(4,120,87,0.8)] hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-16px_rgba(4,120,87,0.75)]"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {justAdded ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2.5"
                      >
                        <Check className="h-5 w-5" />
                        <span>Added to bag</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2.5"
                      >
                        <ShoppingBag className="h-5 w-5" />
                        <span>Add to bag</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={cn(
                    "inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]",
                    wishlisted
                      ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B]"
                      : "border-[#E2E8F0] bg-white text-[#064E3B] hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
                  )}
                >
                  <Heart className={cn("h-4 w-4", wishlisted && "fill-current text-[#047857]")} />
                  <span>{wishlisted ? "Saved in Wishlist" : "Save to Wishlist"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!compared) toggleCompare(product);
                    setCompareOpen(true);
                  }}
                  className={cn(
                    "inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]",
                    compared
                      ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B]"
                      : "border-[#E2E8F0] bg-white text-[#064E3B] hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
                  )}
                >
                  <GitCompareArrows className="h-4 w-4" />
                  <span>{compared ? "View Comparison" : "Compare Specs"}</span>
                </button>
              </div>
            </div>

            {/* Highlights */}
            <Reveal className="rounded-[1.5rem] border border-[#E2E8F0] bg-white p-6">
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#064E3B]">
                Key highlights
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-[15px] text-[#111827]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Trust Row */}
            <div className="grid grid-cols-1 gap-3 text-xs text-[#64748B] sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
                <Truck className="h-4.5 w-4.5 shrink-0 text-[#047857]" />
                <span>Free delivery above ₹1,999</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
                <RotateCcw className="h-4.5 w-4.5 shrink-0 text-[#047857]" />
                <span>30-day hassle-free returns</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
                <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#047857]" />
                <span>{product.specs.warranty}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <Reveal>
          <section className="rounded-[1.75rem] border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-48px_rgba(6,78,59,0.4)] sm:p-10">
            <h2 className="mb-6 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#064E3B]">
              Specifications &amp; care
            </h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Material", value: product.specs.material },
                { label: "Dimensions / Capacity", value: product.specs.dimensions },
                { label: "Weight", value: product.specs.weight },
                { label: "Warranty", value: product.specs.warranty },
                { label: "Care Guide", value: product.specs.care },
                { label: "Origin", value: product.specs.origin },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="space-y-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <dt className="text-sm font-medium text-[#64748B]">
                    {spec.label}
                  </dt>
                  <dd className="text-[15px] font-semibold text-[#064E3B]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#064E3B] sm:text-3xl">
                Pair it with
              </h2>
              <Link
                href="/shop"
                className="text-sm font-semibold text-[#047857] transition-colors hover:text-[#064E3B]"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
