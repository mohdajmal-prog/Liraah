"use client";

import React from "react";
import {
  Sparkles,
  Lock,
  BadgeCheck,
  Truck,
  Headphones,
} from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Easy shopping",
    description:
      "Clear typography, calm layouts, quick product views, and simple order history — built so everyone feels at home.",
  },
  {
    icon: Lock,
    title: "Secure payments",
    description:
      "Encrypted checkout architecture prepared for UPI, cards, and netbanking via Razorpay in our upcoming live release.",
  },
  {
    icon: BadgeCheck,
    title: "Quality products",
    description:
      "Food-grade steel, anodised aluminium, organic cotton, or pure botanicals — always backed by transparent specs.",
  },
  {
    icon: Truck,
    title: "Reliable delivery",
    description:
      "Carefully cushioned, plastic-minimal packaging dispatched swiftly with end-to-end tracking across serviceable pin codes.",
  },
  {
    icon: Headphones,
    title: "Customer support",
    description:
      "Friendly human assistance via phone and email, plus straightforward 30-day returns without confusing fine print.",
  },
];

export function WhyLiraahSection() {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="The LIRAAH standard"
          title="Why LIRAAH?"
          description="Five quiet promises that guide everything we design, pack, and deliver."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title}
                delay={idx * 0.06}
                className="h-full"
              >
                <div className="group flex h-full flex-col rounded-[1.35rem] border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(6,78,59,0.04)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#A7F3D0] hover:shadow-[0_24px_46px_-32px_rgba(6,78,59,0.4)] sm:p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857] transition-all duration-300 group-hover:bg-emerald-gradient group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#064E3B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
