"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Category, getCategoryItemCount } from "@/data/catalog";
import { Reveal } from "@/components/ui/motion";

export function CategoryCard({
  category,
  index = 0,
}: {
  category: Category;
  index?: number;
}) {
  const count = getCategoryItemCount(category.slug);

  return (
    <Reveal className="h-full" delay={Math.min(index, 6) * 0.07} y={18}>
      <Link
        href={`/shop?category=${category.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#E2E8F0] bg-white p-2.5 shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#A7F3D0] hover:shadow-[0_28px_54px_-32px_rgba(6,78,59,0.4)]"
      >
        <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[1.15rem] bg-emerald-gradient-soft">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_65%_at_50%_45%,rgba(16,185,129,0.14),transparent_72%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 25vw"
            loading={index === 0 ? "eager" : "lazy"}
            className="object-contain p-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] sm:p-7"
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#065F46] shadow-[0_4px_12px_-8px_rgba(6,78,59,0.5)] backdrop-blur-sm">
            {count} {count === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-2 pb-2 pt-4 sm:px-2.5">
          <h3 className="font-display text-[1.2rem] font-bold leading-tight tracking-[-0.02em] text-[#064E3B] sm:text-[1.3rem]">
            {category.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#64748B]">
            {category.tagline}
          </p>

          <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-[#047857]">
            <span>Shop {category.name}</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857] transition-all duration-300 group-hover:bg-emerald-gradient group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
