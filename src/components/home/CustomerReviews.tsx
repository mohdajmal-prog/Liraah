"use client";

import React from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/catalog";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";

export function CustomerReviews() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <SectionHeader
            eyebrow="Loved across generations"
            title="Customer reviews"
            description="Real words from families, students, and seniors who use LIRAAH every day."
          />
          <Reveal
            delay={0.1}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2.5 text-sm font-semibold text-[#064E3B] sm:self-auto"
          >
            <Star className="h-4 w-4 fill-[#047857] text-[#047857]" />
            <span>4.9 / 5.0 average rating</span>
          </Reveal>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={Math.min(index, 6) * 0.07} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-[1.35rem] border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-[border-color,background-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-[#A7F3D0] hover:bg-white hover:shadow-[0_24px_46px_-32px_rgba(6,78,59,0.4)]">
                <div>
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#047857] text-[#047857]"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4">
                    <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#064E3B]">
                      &ldquo;{review.title}&rdquo;
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#64748B]">
                      {review.quote}
                    </p>
                  </blockquote>
                </div>

                <figcaption className="mt-6 space-y-1 border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#064E3B]">
                      {review.author}
                    </span>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#047857]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#64748B]">
                    {review.ageGroup} · {review.location}
                  </p>
                  <p className="text-xs font-medium text-[#064E3B]">
                    Purchased: {review.productName}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
