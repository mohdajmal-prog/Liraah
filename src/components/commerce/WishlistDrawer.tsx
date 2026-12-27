"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";

export function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    currency,
  } = useStore();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isWishlistOpen) setWishlistOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isWishlistOpen, setWishlistOpen]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved wishlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-[#064E3B]/30 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl sm:rounded-l-[1.75rem]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                  <Heart className="h-4.5 w-4.5 fill-current" />
                </span>
                <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#064E3B]">
                  Saved wishlist ({wishlistProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F8FAFC] text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-95"
                aria-label="Close wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlistProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center space-y-4 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
                    <Heart className="h-7 w-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-[#064E3B]">
                      No saved items yet
                    </h3>
                    <p className="max-w-xs text-sm text-[#64748B]">
                      Tap the heart icon on any product to save it here for later.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={() => setWishlistOpen(false)}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5"
                  >
                    <span>Browse essentials</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2E8F0]">
                  {wishlistProducts.map((product) => (
                    <li key={product.id} className="flex gap-4 py-5">
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-emerald-gradient-soft"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="96px"
                          className="object-contain p-2"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setWishlistOpen(false)}
                              className="text-base font-semibold text-[#064E3B] transition-colors hover:text-[#047857]"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-sm font-bold text-[#064E3B]">
                              {formatPrice(product.price, currency)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            className="cursor-pointer rounded-full p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#064E3B] active:scale-90"
                            aria-label={`Remove ${product.name} from wishlist`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => addToCart(product, 1)}
                          className="mt-3 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ECFDF5] px-4 text-xs font-semibold text-[#064E3B] transition-all duration-300 hover:bg-emerald-gradient hover:text-white active:scale-[0.98]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Move to bag</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-5">
              <Link
                href="/wishlist"
                onClick={() => setWishlistOpen(false)}
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white text-sm font-semibold text-[#064E3B] transition-colors hover:border-[#A7F3D0] hover:bg-[#ECFDF5]"
              >
                <span>Open full wishlist page</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
