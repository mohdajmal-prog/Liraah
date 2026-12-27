"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check, Heart } from "lucide-react";
import { type Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function AIProductCard({ product, reason }: { product: Product; reason?: string }) {
  const { addToCart, toggleWishlist, isInWishlist, currency } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="flex gap-3 rounded-2xl border border-[#D1FAE5] bg-white p-3 shadow-sm hover:border-[#047857]/50 hover:shadow-md transition-all duration-200">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#ECFDF5]"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="80px"
          className="object-contain p-2"
        />
        {discount && (
          <span className="absolute left-1 top-1 rounded-full bg-[#064E3B] px-1.5 py-0.5 text-[9px] font-bold text-white">
            -{discount}%
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#047857]">
            {product.categoryName}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h4 className="mt-0.5 text-sm font-semibold leading-snug text-[#064E3B] line-clamp-1 hover:text-[#047857] transition-colors">
              {product.name}
            </h4>
          </Link>
          {reason && (
            <p className="mt-0.5 text-[11px] text-[#64748B] line-clamp-2 leading-snug">
              {reason}
            </p>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold text-[#064E3B]">
              {formatPrice(product.price, currency)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-[#64748B] line-through">
                {formatPrice(product.originalPrice, currency)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all cursor-pointer",
                wishlisted
                  ? "border-[#064E3B] bg-[#064E3B] text-white"
                  : "border-[#D1FAE5] bg-white text-[#064E3B] hover:border-[#064E3B]"
              )}
            >
              <Heart className={cn("h-3 w-3", wishlisted && "fill-current")} />
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className={cn(
                "inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all cursor-pointer",
                justAdded
                  ? "bg-[#047857] text-white"
                  : "bg-emerald-gradient text-white hover:brightness-105"
              )}
            >
              {justAdded ? (
                <><Check className="h-3 w-3" /><span>Added</span></>
              ) : (
                <><ShoppingBag className="h-3 w-3" /><span>Add</span></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Horizontal scrollable comparison layout */
export function AIComparisonCards({ products }: { products: Product[] }) {
  const { addToCart, currency } = useStore();

  if (products.length < 2) return null;

  const lowestPrice = Math.min(...products.map((p) => p.price));

  return (
    <div className="mt-2 overflow-x-auto pb-1 scrollbar-none">
      <div className="flex gap-3" style={{ minWidth: `${products.length * 180}px` }}>
        {products.map((product) => {
          const isCheapest = product.price === lowestPrice;
          return (
            <div
              key={product.id}
              className={cn(
                "flex w-44 shrink-0 flex-col rounded-2xl border p-3",
                isCheapest
                  ? "border-[#047857] bg-[#ECFDF5]"
                  : "border-[#D1FAE5] bg-white"
              )}
            >
              {isCheapest && (
                <span className="mb-1.5 self-start rounded-full bg-[#064E3B] px-2 py-0.5 text-[9px] font-bold text-white">
                  Best Price
                </span>
              )}
              <div className="relative mx-auto h-20 w-20">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </div>
              <Link href={`/product/${product.slug}`}>
                <p className="mt-2 text-xs font-semibold text-[#064E3B] line-clamp-2 leading-snug hover:text-[#047857]">
                  {product.name}
                </p>
              </Link>
              <p className="mt-1 text-xs text-[#64748B]">{product.categoryName}</p>
              <p className="mt-1.5 text-sm font-bold text-[#064E3B]">
                {formatPrice(product.price, currency)}
              </p>
              <p className="mt-1 text-[10px] text-[#64748B] line-clamp-2">{product.subtitle}</p>
              <button
                type="button"
                onClick={() => addToCart(product, 1)}
                className="mt-3 flex h-8 w-full items-center justify-center gap-1 rounded-full bg-[#064E3B] text-[11px] font-semibold text-white hover:bg-[#047857] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-3 w-3" />
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
