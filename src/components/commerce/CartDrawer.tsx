"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD_INR = 1999;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    currency,
  } = useStore();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) setCartOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isCartOpen, setCartOpen]);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - cartSubtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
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
                  <ShoppingBag className="h-4.5 w-4.5" />
                </span>
                <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#064E3B]">
                  Your bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F8FAFC] text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-95"
                aria-label="Close shopping bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="space-y-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3.5">
                <div className="flex items-center gap-2 text-sm font-medium text-[#064E3B]">
                  <Truck className="h-4 w-4 shrink-0 text-[#047857]" />
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-semibold text-[#047857]">
                      You unlocked complimentary insured delivery!
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <strong className="font-semibold text-[#064E3B]">
                        {formatPrice(remainingForFreeShipping, currency)}
                      </strong>{" "}
                      more for free delivery
                    </span>
                  )}
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-emerald-gradient"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center space-y-4 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-[#064E3B]">
                      Your shopping bag is empty
                    </h3>
                    <p className="max-w-xs text-sm text-[#64748B]">
                      Explore our curated essentials for home, desk, carry, and wellness.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="group inline-flex h-11 items-center gap-2 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5"
                  >
                    <span>Explore collection</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2E8F0]">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedColor}`}
                      className="flex gap-4 py-5"
                    >
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-emerald-gradient-soft"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="96px"
                          className="object-contain p-2"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="text-base font-semibold text-[#064E3B] transition-colors hover:text-[#047857]"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-xs text-[#64748B]">
                              Finish: {item.selectedColor}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.selectedColor)
                            }
                            className="cursor-pointer rounded-full p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#064E3B] active:scale-90"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex h-9 items-center rounded-full border border-[#E2E8F0] bg-white px-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                  item.selectedColor
                                )
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-90"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold tabular-nums text-[#064E3B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                  item.selectedColor
                                )
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-90"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-base font-bold text-[#064E3B]">
                            {formatPrice(item.product.price * item.quantity, currency)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="space-y-4 border-t border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm text-[#64748B]">
                    <span>Estimated delivery</span>
                    <span>
                      {remainingForFreeShipping === 0
                        ? "Free"
                        : formatPrice(149, currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lg font-bold text-[#064E3B]">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal, currency)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-gradient text-base font-semibold text-white shadow-[0_16px_32px_-18px_rgba(4,120,87,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-16px_rgba(4,120,87,0.75)] active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Proceed to checkout</span>
                  <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <p className="text-center text-xs text-[#64748B]">
                  Frontend preview · Live Razorpay payments arrive in Phase 2.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
