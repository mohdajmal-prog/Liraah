"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Heart,
  ShoppingBag,
  Check,
  Minus,
  Plus,
  GitCompareArrows,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice, getDiscountPercentage } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function QuickViewContent({ product }: { product: Product }) {
  const {
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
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

  const handleAdd = () => {
    addToCart(product, quantity, selectedColor);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setJustAdded(false);
      closeQuickView();
    }, 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 14 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[1.75rem] border border-white/70 bg-white shadow-[0_40px_100px_-40px_rgba(6,78,59,0.55)] md:grid-cols-2"
    >
      <button
        type="button"
        onClick={closeQuickView}
        className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white/95 text-[#064E3B] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#ECFDF5]"
        aria-label="Close Quick View"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Left: Product Image */}
      <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-emerald-gradient-soft p-8 md:min-h-[480px]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_45%,rgba(16,185,129,0.16),transparent_72%)]"
          aria-hidden="true"
        />
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-8 transition-transform duration-700 hover:scale-[1.04] sm:p-12"
        />
        <div className="absolute left-5 top-5 flex gap-2">
          {discount && (
            <span className="inline-flex items-center rounded-full bg-emerald-gradient px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_22px_-12px_rgba(4,120,87,0.8)]">
              Save {discount}%
            </span>
          )}
          {product.badge && <Badge variant="soft">{product.badge}</Badge>}
        </div>
      </div>

      {/* Right: Details & Actions */}
      <div className="flex flex-col justify-between space-y-5 p-6 sm:p-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between pr-8">
            <span className="text-sm font-semibold text-[#047857]">
              {product.categoryName}
            </span>
            {product.badge && (
              <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold text-[#064E3B]">
                {product.badge}
              </span>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#064E3B]">
              {product.name}
            </h2>
            <p className="mt-1 text-[15px] text-[#64748B]">{product.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold tracking-[-0.03em] text-[#064E3B]">
              {formatPrice(product.price, currency)}
            </span>
            {product.originalPrice && (
              <span className="text-base text-[#64748B] line-through">
                {formatPrice(product.originalPrice, currency)}
              </span>
            )}
          </div>

          <p className="text-[15px] leading-relaxed text-[#64748B]">
            {product.description}
          </p>

          {product.colors.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#64748B]">
                Finish:{" "}
                <span className="font-semibold text-[#064E3B]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 active:scale-[0.97]",
                      selectedColor === color.name
                        ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B]"
                        : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#A7F3D0] hover:text-[#064E3B]"
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <ul className="space-y-1.5 pt-1">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#64748B]">
                <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-[#E2E8F0] bg-white px-1.5">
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
              onClick={handleAdd}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-white transition-all duration-300",
                justAdded
                  ? "bg-[#065F46]"
                  : "bg-emerald-gradient shadow-[0_16px_32px_-18px_rgba(4,120,87,0.8)] hover:-translate-y-0.5"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="h-4.5 w-4.5" />
                    <span>Added to bag</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="inline-flex items-center gap-2"
                  >
                    <ShoppingBag className="h-4.5 w-4.5" />
                    <span>Add to bag</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                  wishlisted
                    ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B]"
                    : "border-[#E2E8F0] text-[#64748B] hover:border-[#A7F3D0] hover:text-[#064E3B]"
                )}
              >
                <Heart className={cn("h-3.5 w-3.5", wishlisted && "fill-current")} />
                {wishlisted ? "Saved" : "Save"}
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(product)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                  compared
                    ? "border-[#047857] bg-[#ECFDF5] text-[#064E3B]"
                    : "border-[#E2E8F0] text-[#64748B] hover:border-[#A7F3D0] hover:text-[#064E3B]"
                )}
              >
                <GitCompareArrows className="h-3.5 w-3.5" />
                {compared ? "In Compare" : "Compare"}
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={closeQuickView}
              className="group inline-flex items-center gap-1 text-sm font-semibold text-[#047857] transition-colors hover:text-[#064E3B]"
            >
              <span>Full details</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <ShieldCheck className="h-4 w-4 text-[#047857]" />
            {product.specs.warranty} · Free delivery on orders above ₹1,999
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useStore();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickViewProduct) closeQuickView();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view of ${quickViewProduct.name}`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-[#064E3B]/35 backdrop-blur-sm"
        />

        <QuickViewContent key={quickViewProduct.id} product={quickViewProduct} />
      </div>
    </AnimatePresence>
  );
}
