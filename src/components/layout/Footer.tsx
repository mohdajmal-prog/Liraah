"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/layout/BrandLogo";

const SHOPPING_LINKS = [
  { href: "/shop", label: "All Products" },
  { href: "/categories", label: "Shop by Category" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/best-sellers", label: "Best Sellers" },
  { href: "/orders", label: "My Orders" },
];

const SUPPORT_LINKS = [
  { href: "/support#shipping", label: "Shipping & Delivery Guide" },
  { href: "/support#returns", label: "30-Day Easy Returns" },
  { href: "/support#faq", label: "Help Center & FAQs" },
  { href: "/support#privacy", label: "Privacy Policy" },
  { href: "/support#terms", label: "Terms & Conditions" },
];

export function Footer() {
  const { currency, setCurrency, setCompareOpen } = useStore();

  return (
    <footer className="relative overflow-hidden bg-[#064E3B] pb-20 text-white sm:pb-0">
      <div
        className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#10B981]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-24 h-[24rem] w-[24rem] rounded-full bg-[#047857]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(110,231,183,0.6),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* About LIRAAH */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex w-fit items-center rounded-2xl bg-white px-4 py-2.5 shadow-[0_16px_36px_-24px_rgba(0,0,0,0.55)]"
              aria-label="LIRAAH Home"
            >
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-white/70">
              Thoughtfully crafted everyday essentials for calm homes, focused
              desks, and effortless journeys — designed to be clear, comfortable,
              and intuitive for ages 10 to 60+.
            </p>

          </div>

          {/* Shopping Information */}
          <div className="space-y-3.5 lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-[-0.01em] text-white">
              Shopping info
            </h3>
            <ul className="space-y-2.5 text-[15px] text-white/65">
              {SHOPPING_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  className="cursor-pointer transition-colors duration-200 hover:text-white"
                >
                  Compare Products
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div className="space-y-3.5 lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-[-0.01em] text-white">
              Customer support
            </h3>
            <ul className="space-y-2.5 text-[15px] text-white/65">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-[-0.01em] text-white">
              Contact and social
            </h3>
            <ul className="space-y-3 text-[15px] text-white/70">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#6EE7B7]" />
                <a
                  href="mailto:care@liraah.com"
                  className="transition-colors hover:text-white"
                >
                  care@liraah.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#6EE7B7]" />
                <span>+91 80 4120 9800 (Mon–Sat, 9–7)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#6EE7B7]" />
                <span>Indiranagar Studio, Bengaluru 560038</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { href: "https://instagram.com", label: "Instagram" },
                { href: "https://youtube.com", label: "YouTube" },
                { href: "https://linkedin.com", label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm transition-colors duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/55">
            © 2026 LIRAAH. Designed for clarity, craft, and everyday ease.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-white/60">
              Display currency
            </span>
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setCurrency("INR")}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                  currency === "INR"
                    ? "bg-white text-[#064E3B] shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                INR ₹
              </button>
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                  currency === "USD"
                    ? "bg-white text-[#064E3B] shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                USD $
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
