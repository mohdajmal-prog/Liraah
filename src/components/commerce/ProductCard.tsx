"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Eye, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice, getDiscountPercentage } from "@/lib/utils";
import { Reveal } from "@/components/ui/motion";

export function ProductCard({
  product,
  index = 0,
  featured = false,
}: {
  product: Product;
  index?: number;
  featured?: boolean;
}) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    openQuickView,
    currency,
  } = useStore();

  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.price, product.originalPrice);

  const handleQuickAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <Reveal
      className="h-full w-full"
      delay={Math.min(index, 8) * 0.055}
      y={18}
    >
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:border-[#A7F3D0] hover:-translate-y-1 hover:border-[#A7F3D0] hover:shadow-[0_26px_50px_-30px_rgba(6,78,59,0.42)]",
          featured && "border-[#D1FAE5]"
        )}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[linear-gradient(160deg,#FFFFFF_0%,#F8FAFC_100%)]">
          <Link
            href={`/product/${product.slug}`}
            className="relative block h-full w-full"
            aria-label={`View ${product.name}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              loading={index === 0 ? "eager" : "lazy"}
              className="object-contain p-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] sm:p-6"
            />
            <span
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(209,250,229,0.5),transparent_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden="true"
            />
          </Link>

          {/* Badges */}
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {discount && (
              <span className="inline-flex items-center rounded-full bg-emerald-gradient px-2.5 py-1 text-[11px] font-bold text-white shadow-[0_8px_18px_-10px_rgba(4,120,87,0.8)]">
                {discount}% off
              </span>
            )}
            {product.badge && (
              <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#064E3B] backdrop-blur-sm">
                {product.badge}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            onClick={() => toggleWishlist(product)}
            whileTap={{ scale: 0.82 }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            aria-pressed={wishlisted}
            className={cn(
              "absolute right-2.5 top-2.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300",
              wishlisted
                ? "border-transparent bg-emerald-gradient text-white shadow-[0_10px_22px_-12px_rgba(4,120,87,0.9)]"
                : "border-[#E2E8F0] bg-white/90 text-[#064E3B] hover:border-[#A7F3D0] hover:bg-white"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={wishlisted ? "on" : "off"}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="inline-flex"
              >
                <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Quick view stays reachable on touch, slides in on hover on desktop */}
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-2.5 right-2.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white/95 text-[#064E3B] shadow-[0_10px_22px_-14px_rgba(6,78,59,0.5)] transition-all duration-300 hover:border-[#A7F3D0] hover:bg-white sm:translate-y-1.5 sm:opacity-0 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3.5 sm:px-4 sm:pb-4">
          <p className="text-[11px] font-medium text-[#64748B]">
            {product.categoryName}
          </p>

          <Link href={`/product/${product.slug}`} className="mt-1 block">
            <h3 className="font-display text-[15px] font-bold leading-snug tracking-[-0.015em] text-[#111827] transition-colors duration-300 group-hover:text-[#047857]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-1 text-[13px] text-[#64748B]">
            {product.subtitle}
          </p>

          <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-3">
            <span className="text-[17px] font-bold tracking-[-0.02em] text-[#064E3B]">
              {formatPrice(product.price, currency)}
            </span>
            {product.originalPrice && (
              <span className="text-[13px] text-[#64748B] line-through">
                {formatPrice(product.originalPrice, currency)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            onClick={handleQuickAdd}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border text-[14px] font-semibold transition-all duration-300",
              justAdded
                ? "border-transparent bg-emerald-gradient text-white shadow-[0_12px_24px_-16px_rgba(4,120,87,0.9)]"
                : "border-[#064E3B]/15 bg-white text-[#064E3B] hover:border-transparent hover:bg-emerald-gradient hover:text-white hover:shadow-[0_12px_24px_-16px_rgba(4,120,87,0.8)]"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Added to bag</span>
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>Add to bag</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </article>
    </Reveal>
  );
}
