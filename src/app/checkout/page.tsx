"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  Lock,
  ShoppingBag,
  MapPin,
  Plus,
  Check,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    placeOrder,
    currency,
    addresses,
    selectedAddressId,
    selectedAddress,
    selectAddress,
    addAddress,
  } = useStore();

  const [placedOrderRef, setPlacedOrderRef] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [label, setLabel] = useState("Family Home");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");

  const shippingFee = cartSubtotal >= 1999 || cartSubtotal === 0 ? 0 : 149;
  const total = cartSubtotal + shippingFee;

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

  const handlePlaceOrder = () => {
    const order = placeOrder(shippingFee);
    setPlacedOrderRef(order.id);
  };

  if (placedOrderRef) {
    return (
      <div className="bg-[#F8FAFC] py-14 pb-28 sm:py-24 sm:pb-24">
        <div className="mx-auto max-w-xl px-4 text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="text-3xl font-bold text-[#064E3B]">
            Order Preview Confirmed
          </h1>
          <p className="text-base text-[#64748B]">
            Thank you{selectedAddress?.fullName ? `, ${selectedAddress.fullName}` : ""}! Reference{" "}
            <strong className="text-[#064E3B]">{placedOrderRef}</strong> was simulated
            for delivery to <strong>{selectedAddress?.label}</strong> ({selectedAddress?.city}).
            No payment was charged.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-gradient px-8 text-base font-semibold text-white shadow-[0_16px_32px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 transition-colors"
            >
              Continue Exploring LIRAAH
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] py-8 pb-28 sm:py-16 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#047857]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shop</span>
        </Link>

        {/* Checkout preview notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm text-[#064E3B]">
          <Info className="h-5 w-5 shrink-0 text-[#047857] mt-0.5" />
          <div>
            <strong>Checkout Preview:</strong> A saved address is pre-selected
            for quick testing. No real order or payment is processed — Razorpay integrates
            in Phase 2.
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 sm:p-12 text-center space-y-4">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#064E3B]" />
            <h1 className="text-2xl font-bold text-[#064E3B]">
              Your shopping bag is empty
            </h1>
            <p className="text-base text-[#64748B]">
              Add products to your bag to try our one-tap saved-address checkout flow.
            </p>
            <Link
              href="/shop"
              className="inline-flex h-12 items-center rounded-full bg-emerald-gradient px-7 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Saved Address Selector + Optional Add Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-8 space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-[#064E3B]">
                      Delivery Address
                    </h1>
                    <p className="text-sm text-[#64748B]">
                      Previously selected address is ready, or pick / add another below.
                    </p>
                  </div>

                  {!showAddForm && (
                    <button
                      type="button"
                      onClick={() => setShowAddForm(true)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-4 text-sm font-semibold text-[#064E3B] hover:bg-[#ECFDF5] transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="h-4 w-4 text-[#047857]" />
                      <span>Add Another Address</span>
                    </button>
                  )}
                </div>

                {/* Saved Addresses List */}
                <div className="space-y-3" role="radiogroup" aria-label="Saved delivery addresses">
                  {addresses.map((addr) => {
                    const isSelected = addr.id === selectedAddressId;
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => selectAddress(addr.id)}
                        className={cn(
                          "flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                          isSelected
                            ? "border-[#064E3B] bg-[#ECFDF5] shadow-xs"
                            : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#A7F3D0] hover:bg-white"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isSelected
                              ? "border-[#064E3B] bg-[#064E3B] text-white"
                              : "border-[#E2E8F0] bg-white"
                          )}
                        >
                          {isSelected && <Check className="h-3.5 w-3.5" />}
                        </span>

                        <div className="flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-[#064E3B]">
                              <MapPin className="h-3.5 w-3.5 text-[#047857]" />
                              {addr.label}
                            </span>
                            {addr.isPreloaded && (
                              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B] border border-[#E2E8F0]">
                                Preloaded
                              </span>
                            )}
                            {isSelected && (
                              <span className="rounded-full bg-[#064E3B] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                                Selected
                              </span>
                            )}
                          </div>
                          <p className="text-[15px] font-semibold text-[#064E3B]">
                            {addr.fullName} · {addr.phone}
                          </p>
                          <p className="text-sm text-[#64748B]">
                            {addr.street}, {addr.city}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Expandable Add Another Address Form */}
                {showAddForm && (
                  <form
                    onSubmit={handleSaveNewAddress}
                    className="rounded-2xl border border-[#A7F3D0] bg-[#F8FAFC] p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-[#064E3B]">
                        Add a New Delivery Address
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#64748B] hover:text-[#064E3B] cursor-pointer"
                        aria-label="Cancel adding address"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label htmlFor="addr-label" className="text-sm font-medium text-[#64748B]">
                          Address Label
                        </label>
                        <input
                          id="addr-label"
                          type="text"
                          value={label}
                          onChange={(e) => setLabel(e.target.value)}
                          placeholder="Home, Office, Parents..."
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="addr-name" className="text-sm font-medium text-[#64748B]">
                          Full Name
                        </label>
                        <input
                          id="addr-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Recipient name"
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label htmlFor="addr-phone" className="text-sm font-medium text-[#64748B]">
                          Phone Number
                        </label>
                        <input
                          id="addr-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="addr-city" className="text-sm font-medium text-[#64748B]">
                          City &amp; PIN Code
                        </label>
                        <input
                          id="addr-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Bengaluru 560038"
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="addr-street" className="text-sm font-medium text-[#64748B]">
                        House / Street / Landmark
                      </label>
                      <input
                        id="addr-street"
                        type="text"
                        required
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        placeholder="Flat 4B, Greenview Apartments, 100 Feet Road"
                        className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 transition-colors cursor-pointer"
                      >
                        <Check className="h-4 w-4" />
                        <span>Save &amp; Use This Address</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="inline-flex h-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#064E3B] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex items-center gap-3 text-sm text-[#64748B]">
                  <Lock className="h-5 w-5 text-[#047857] shrink-0" />
                  <span>
                    Payment Gateway: <strong>Razorpay</strong> (Phase 2 integration).
                  </span>
                </div>

              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 space-y-6 h-fit">
              <h2 className="text-xl font-bold text-[#064E3B]">Order Summary</h2>

              <ul className="divide-y divide-[#E2E8F0]">
                {cart.map((item) => (
                  <li
                    key={`${item.product.id}-${item.selectedColor}`}
                    className="flex items-center gap-3.5 py-3.5"
                  >
                    <div className="relative h-16 w-16 shrink-0 rounded-xl bg-white border border-[#E2E8F0]">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#064E3B]">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {item.selectedColor} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#064E3B]">
                      {formatPrice(item.product.price * item.quantity, currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 border-t border-[#E2E8F0] pt-4 text-sm">
                <div className="flex justify-between text-[#64748B]">
                  <span>Delivering to</span>
                  <span className="font-semibold text-[#064E3B]">
                    {selectedAddress?.label}
                  </span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Delivery</span>
                  <span>{shippingFee === 0 ? "Free" : formatPrice(shippingFee, currency)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#064E3B] pt-2 border-t border-[#E2E8F0]">
                  <span>Total</span>
                  <span className="text-[#064E3B]">{formatPrice(total, currency)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="inline-flex h-13 w-full items-center justify-center rounded-full bg-emerald-gradient px-6 text-center text-base font-semibold text-white shadow-[0_16px_32px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-16px_rgba(4,120,87,0.75)] active:translate-y-0 active:scale-[0.98] cursor-pointer"
              >
                Place Order to {selectedAddress?.label} ({formatPrice(total, currency)})
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
