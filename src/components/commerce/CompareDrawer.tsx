"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  GitCompareArrows,
  ShoppingBag,
  Trash2,
  Check,
  Plus,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { PRODUCTS } from "@/data/catalog";

export function CompareDrawer() {
  const {
    compareProducts,
    isCompareOpen,
    setCompareOpen,
    toggleCompare,
    clearCompare,
    addToCart,
    currency,
  } = useStore();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCompareOpen) setCompareOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isCompareOpen, setCompareOpen]);

  const suggestedAdditions = PRODUCTS.filter(
    (p) => !compareProducts.some((c) => c.id === p.id)
  ).slice(0, 3);

  return (
    <>
      {/* Full Comparison Modal */}
      <AnimatePresence>
        {isCompareOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Product comparison"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCompareOpen(false)}
              className="fixed inset-0 bg-[#064E3B]/30 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#064E3B]">
                    <GitCompareArrows className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#064E3B]">
                      Compare Products
                    </h2>
                    <p className="text-sm text-[#64748B]">
                      Compare price, highlights, and specifications side by side.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {compareProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCompare}
                      className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#64748B] hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setCompareOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-[#064E3B] hover:bg-[#ECFDF5] cursor-pointer"
                    aria-label="Close comparison"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-auto p-6">
                {compareProducts.length === 0 ? (
                  <div className="space-y-6 py-8 text-center">
                    <div className="mx-auto max-w-md space-y-2">
                      <h3 className="text-lg font-semibold text-[#064E3B]">
                        No products selected for comparison yet
                      </h3>
                      <p className="text-sm text-[#64748B]">
                        Click the compare icon on any product card, or pick one below to start comparing.
                      </p>
                    </div>
                    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                      {suggestedAdditions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleCompare(item)}
                          className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] p-3 text-left hover:border-[#047857] hover:bg-[#F8FAFC] cursor-pointer"
                        >
                          <div className="relative h-12 w-12 shrink-0 rounded-xl bg-[#F8FAFC]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="48px"
                              className="object-contain p-1"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#064E3B]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#047857] font-medium inline-flex items-center gap-1">
                              <Plus className="h-3 w-3" /> Add
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[#E2E8F0]">
                          <th className="w-40 py-4 pr-4 text-sm font-medium text-[#64748B] align-top">
                            Product
                          </th>
                          {compareProducts.map((product) => (
                            <th key={product.id} className="p-4 align-top">
                              <div className="relative rounded-2xl bg-[#F8FAFC] p-4">
                                <button
                                  type="button"
                                  onClick={() => toggleCompare(product)}
                                  className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#64748B] hover:text-[#064E3B] shadow-xs cursor-pointer"
                                  aria-label={`Remove ${product.name} from compare`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                                <div className="relative mx-auto h-32 w-32">
                                  <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="128px"
                                    className="object-contain"
                                  />
                                </div>
                              </div>
                              <Link
                                href={`/product/${product.slug}`}
                                onClick={() => setCompareOpen(false)}
                                className="mt-3 block text-base font-bold text-[#064E3B] hover:text-[#064E3B]"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs font-normal text-[#64748B]">
                                {product.categoryName}
                              </p>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0] text-sm">
                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Price</td>
                          {compareProducts.map((product) => {
                            const discount = getDiscountPercentage(
                              product.price,
                              product.originalPrice
                            );
                            return (
                              <td key={product.id} className="p-4">
                                <span className="text-lg font-bold text-[#064E3B]">
                                  {formatPrice(product.price, currency)}
                                </span>
                                {product.originalPrice && (
                                  <span className="ml-2 text-xs text-[#64748B] line-through">
                                    {formatPrice(product.originalPrice, currency)}
                                  </span>
                                )}
                                {discount && (
                                  <span className="ml-2 inline-block rounded-full bg-[#ECFDF5] px-2 py-0.5 text-xs font-semibold text-[#064E3B]">
                                    -{discount}%
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B] align-top">
                            Key Features
                          </td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4 align-top">
                              <ul className="space-y-1.5">
                                {product.highlights.map((h) => (
                                  <li key={h} className="flex items-start gap-1.5 text-xs text-[#64748B]">
                                    <Check className="h-3.5 w-3.5 shrink-0 text-[#047857] mt-0.5" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                          ))}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Material</td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4 text-[#064E3B]">
                              {product.specs.material}
                            </td>
                          ))}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Dimensions</td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4 text-[#064E3B]">
                              {product.specs.dimensions}
                            </td>
                          ))}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Weight</td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4 text-[#064E3B]">
                              {product.specs.weight}
                            </td>
                          ))}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Warranty</td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4 text-[#064E3B] font-medium">
                              {product.specs.warranty}
                            </td>
                          ))}
                        </tr>

                        <tr>
                          <td className="py-4 pr-4 font-semibold text-[#64748B]">Action</td>
                          {compareProducts.map((product) => (
                            <td key={product.id} className="p-4">
                              <button
                                type="button"
                                onClick={() => addToCart(product, 1)}
                                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#064E3B] px-4 text-sm font-semibold text-white hover:bg-[#047857] transition-colors cursor-pointer"
                              >
                                <ShoppingBag className="h-4 w-4" />
                                Add to Bag
                              </button>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
