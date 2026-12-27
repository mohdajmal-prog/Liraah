"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";

const FEATURED_PRODUCT = PRODUCTS.find((product) => product.slug === "travel-pouch");
const EASE = [0.22, 1, 0.36, 1] as const;

const TRUST_POINTS = [
  { icon: Truck, label: "Free delivery over ₹1,999" },
  { icon: RotateCcw, label: "30-day easy returns" },
  { icon: ShieldCheck, label: "Secure checkout" },
];

export function HeroSection() {
  const { currency } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const productY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const discount = FEATURED_PRODUCT
    ? getDiscountPercentage(FEATURED_PRODUCT.price, FEATURED_PRODUCT.originalPrice)
    : null;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] pb-14 pt-10 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Ambient emerald lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-emerald-radial"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-[#10B981]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#047857]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14">
          {/* Copy */}
          <div className="max-w-[36rem]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-white/80 py-1.5 pl-2 pr-4 text-sm font-medium text-[#065F46] shadow-[0_8px_24px_-18px_rgba(4,120,87,0.5)] backdrop-blur-sm"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-gradient text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              Thoughtfully made for every day
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
              className="mt-6 font-display text-[2.85rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#064E3B] sm:text-[4rem] lg:text-[4.75rem]"
            >
              Everyday things,{" "}
              <span className="text-emerald-gradient">made to be used.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.14 }}
              className="mt-6 max-w-[48ch] text-[16px] leading-[1.7] text-[#64748B] sm:text-[18px]"
            >
              Steel tiffins that keep lunch warm, cotton towels that soften with
              every wash, a tote that carries the week&rsquo;s shopping. Chosen
              for Indian homes, priced for everyday.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link
                href="/shop"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-emerald-gradient px-7 text-[15px] font-semibold text-white shadow-[0_18px_36px_-18px_rgba(4,120,87,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-16px_rgba(4,120,87,0.65)] active:translate-y-0 active:scale-[0.98] sm:px-8 sm:text-base"
              >
                <span>Shop all essentials</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#shop-by-category"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white/80 px-7 text-[15px] font-semibold text-[#064E3B] backdrop-blur-sm transition-all duration-300 hover:border-[#047857]/45 hover:bg-white active:scale-[0.98] sm:text-base"
              >
                <span>Browse categories</span>
                <ArrowRight className="h-4 w-4 text-[#047857] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#64748B]"
            >
              {TRUST_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.label} className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{point.label}</span>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Featured product */}
          {FEATURED_PRODUCT && (
            <motion.div
              style={{ y: productY }}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
              className="relative"
            >
              <div
                className="pointer-events-none absolute -inset-6 rounded-[2.75rem] bg-[radial-gradient(60%_60%_at_60%_35%,rgba(16,185,129,0.22),transparent_70%)] blur-xl"
                aria-hidden="true"
              />

              <Link
                href={`/product/${FEATURED_PRODUCT.slug}`}
                className="group relative block overflow-hidden rounded-[2rem] border border-white/70 bg-emerald-gradient-soft p-3 shadow-[0_36px_80px_-42px_rgba(6,78,59,0.45)] ring-1 ring-[#064E3B]/5 transition-shadow duration-500 hover:shadow-[0_44px_90px_-40px_rgba(6,78,59,0.5)] sm:p-4"
                aria-label={`${FEATURED_PRODUCT.name}, ${formatPrice(
                  FEATURED_PRODUCT.price,
                  currency
                )}`}
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[1.5rem] bg-white">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_40%,rgba(209,250,229,0.55),transparent_75%)]"
                    aria-hidden="true"
                  />
                  <Image
                    src={FEATURED_PRODUCT.image}
                    alt={FEATURED_PRODUCT.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />

                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#064E3B] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                    {FEATURED_PRODUCT.badge ?? "Featured"}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-4 px-2 pb-1 pt-4 sm:px-3">
                  <div className="min-w-0">
                    <p className="text-sm text-[#64748B]">
                      {FEATURED_PRODUCT.categoryName}
                    </p>
                    <p className="mt-0.5 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-[#064E3B] sm:text-[1.5rem]">
                      {FEATURED_PRODUCT.name}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="flex items-baseline justify-end gap-2">
                      <span className="text-xl font-bold text-[#064E3B]">
                        {formatPrice(FEATURED_PRODUCT.price, currency)}
                      </span>
                      {FEATURED_PRODUCT.originalPrice && (
                        <span className="text-sm text-[#64748B] line-through">
                          {formatPrice(FEATURED_PRODUCT.originalPrice, currency)}
                        </span>
                      )}
                    </div>
                    {discount && (
                      <p className="mt-0.5 text-xs font-semibold text-[#047857]">
                        Save {discount}% today
                      </p>
                    )}
                  </div>
                </div>
              </Link>

              {/* Floating price / discount chip */}
              <div className="pointer-events-none absolute -left-3 bottom-24 hidden animate-float-slow sm:block lg:-left-6">
                <div className="glass-panel flex items-center gap-2.5 rounded-2xl border border-white/70 px-4 py-2.5 shadow-[0_18px_40px_-22px_rgba(6,78,59,0.4)]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-gradient text-white">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Everyday price
                    </p>
                    <p className="text-sm font-bold text-[#064E3B]">
                      Fair &amp; transparent
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
