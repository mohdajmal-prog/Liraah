"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Heart,
  ShoppingBag,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Info,
  Plus,
  Check,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/utils";

export default function AccountPage() {
  const {
    wishlistProducts,
    cartCount,
    cartSubtotal,
    setCartOpen,
    currency,
    addresses,
    selectedAddressId,
    selectAddress,
    addAddress,
  } = useStore();

  const [previewSignedIn, setPreviewSignedIn] = useState(false);
  const [nameInput, setNameInput] = useState("Ananya Sharma");
  const [emailInput, setEmailInput] = useState("ananya@example.com");

  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState("Family Home");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !street.trim() || !city.trim()) return;
    addAddress({
      label: label.trim() || "Other",
      fullName: fullName.trim(),
      phone: phone.trim(),
      street: street.trim(),
      city: city.trim(),
      isPreloaded: false,
    });
    setFullName("");
    setPhone("");
    setStreet("");
    setCity("");
    setShowAddForm(false);
  };

  return (
    <div className="bg-[#F8FAFC] py-10 pb-28 sm:py-16 sm:pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Transparent Phase 1 Banner */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#047857]/25 bg-[#ECFDF5] p-4 text-sm text-[#064E3B]">
          <Info className="h-5 w-5 shrink-0 text-[#047857] mt-0.5" />
          <div>
            <strong>Frontend Account Preview:</strong> Live Auth.js
            authentication and Supabase order history will be connected in Phase 2.
            Your bag, wishlist, and saved addresses persist locally in this browser.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Profile Card */}
          <div className="lg:col-span-5 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 space-y-6 h-fit">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-gradient text-white shrink-0 shadow-[0_12px_24px_-14px_rgba(4,120,87,0.8)]">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#064E3B]">
                  {previewSignedIn ? nameInput : "Your Account"}
                </h1>
                <p className="text-sm text-[#64748B]">
                  {previewSignedIn ? emailInput : "Preview customer profile"}
                </p>
              </div>
            </div>

            {!previewSignedIn ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPreviewSignedIn(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label htmlFor="account-name" className="text-sm font-semibold text-[#064E3B]">
                    Display Name
                  </label>
                  <input
                    id="account-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="h-12 w-full rounded-full border border-[#E2E8F0] bg-white px-4 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="account-email" className="text-sm font-semibold text-[#064E3B]">
                    Email Address
                  </label>
                  <input
                    id="account-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="h-12 w-full rounded-full border border-[#E2E8F0] bg-white px-4 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 w-full rounded-full bg-emerald-gradient text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Preview Account
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#064E3B] border border-[#E2E8F0]">
                  <ShieldCheck className="h-4 w-4 text-[#047857]" />
                  <span>Preview Active</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewSignedIn(false)}
                  className="h-11 w-full rounded-full border border-[#E2E8F0] bg-white text-sm font-semibold text-[#064E3B] hover:border-[#064E3B] cursor-pointer"
                >
                  Exit Preview
                </button>
              </div>
            )}
          </div>

          {/* Right Summary + Saved Addresses */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <ShoppingBag className="h-6 w-6 text-[#047857]" />
                  <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#064E3B]">Shopping Bag</h2>
                  <p className="text-sm text-[#64748B]">
                    {cartCount} {cartCount === 1 ? "item" : "items"} ·{" "}
                    <strong className="text-[#064E3B]">
                      {formatPrice(cartSubtotal, currency)}
                    </strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#047857] cursor-pointer"
                >
                  <span>Open Bag</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <Heart className="h-6 w-6 text-[#047857]" />
                  <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#064E3B]">Saved Wishlist</h2>
                  <p className="text-sm text-[#64748B]">
                    {wishlistProducts.length} saved essentials waiting for you.
                  </p>
                </div>
                <Link
                  href="/wishlist"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#047857]"
                >
                  <span>View Wishlist</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Saved Delivery Addresses */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-[#047857]" />
                  <h2 className="text-lg font-bold text-[#064E3B]">
                    Saved Addresses
                  </h2>
                </div>
                {!showAddForm && (
                  <button
                    type="button"
                    onClick={() => setShowAddForm(true)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white border border-[#E2E8F0] px-4 text-xs font-semibold text-[#064E3B] hover:border-[#064E3B] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#047857]" />
                    <span>Add Another Address</span>
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {addresses.map((addr) => {
                  const selected = addr.id === selectedAddressId;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => selectAddress(addr.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer",
                        selected
                          ? "border-[#064E3B] bg-white shadow-xs"
                          : "border-[#E2E8F0] bg-white/70 hover:bg-white"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          selected
                            ? "border-[#064E3B] bg-[#064E3B] text-white"
                            : "border-[#E2E8F0]"
                        )}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                      <div className="flex-1 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#064E3B]">{addr.label}</span>
                          {selected && (
                            <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#064E3B]">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-[#064E3B] mt-0.5">
                          {addr.fullName} · {addr.phone}
                        </p>
                        <p className="text-[#64748B]">
                          {addr.street}, {addr.city}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {showAddForm && (
                <form
                  onSubmit={handleSaveNewAddress}
                  className="rounded-2xl border border-[#A7F3D0] bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#064E3B]">
                      New Delivery Address
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-[#64748B] hover:text-[#064E3B] cursor-pointer"
                      aria-label="Close form"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={label}
                      onChange={(e) => setLabel(e.target.value)}
                      placeholder="Label (Home, Office...)"
                      className="h-11 rounded-xl border border-[#E2E8F0] px-3 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="h-11 rounded-xl border border-[#E2E8F0] px-3 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className="h-11 rounded-xl border border-[#E2E8F0] px-3 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City & PIN Code"
                      className="h-11 rounded-xl border border-[#E2E8F0] px-3 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Street Address & Landmark"
                    className="h-11 w-full rounded-xl border border-[#E2E8F0] px-3 text-sm"
                  />
                  <button
                    type="submit"
                    className="h-11 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
