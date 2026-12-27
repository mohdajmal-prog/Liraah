"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/motion";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-[#F8FAFC] pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal y={26}>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-emerald-gradient px-6 py-10 text-white shadow-[0_40px_90px_-50px_rgba(6,78,59,0.75)] sm:rounded-[2.25rem] sm:px-12 sm:py-14 lg:px-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#34D399]/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#10B981]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08)_0%,transparent_45%)]"
              aria-hidden="true"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#6EE7B7]" />
                  The LIRAAH letter
                </p>
                <h2 className="mt-4 font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[2.4rem]">
                  Stay in the loop with LIRAAH
                </h2>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/80 sm:text-base">
                  Thoughtful updates on seasonal releases, restocks, and care
                  guides. No spam — unsubscribe anytime with one click.
                </p>
              </div>

              <div>
                {submitted ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-white/20 bg-white/12 p-5 backdrop-blur-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6EE7B7]" />
                    <div>
                      <p className="font-semibold text-white">
                        You&rsquo;re on the list
                      </p>
                      <p className="mt-0.5 text-sm text-white/80">
                        Welcome to the LIRAAH preview list. Watch your inbox for
                        the next release.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-3 sm:flex-row"
                    noValidate
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#047857]"
                        aria-hidden="true"
                      />
                      <input
                        id="newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Enter your email address"
                        className="h-13 w-full rounded-full border border-white/30 bg-white/95 pl-11 pr-5 text-[15px] text-[#064E3B] placeholder:text-[#64748B] transition-shadow focus:outline-none focus:ring-4 focus:ring-white/25"
                      />
                    </div>
                    <button
                      type="submit"
                      className="group inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[#064E3B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ECFDF5] active:translate-y-0 active:scale-[0.98]"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}

                {error && (
                  <p
                    className="mt-3 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
