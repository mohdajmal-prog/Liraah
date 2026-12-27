"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageCheck, ShoppingBag } from "lucide-react";
import { useStore, type CustomerOrder } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";

function OrderCard({
  order,
  current,
}: {
  order: CustomerOrder;
  current: boolean;
}) {
  const placedDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(order.createdAt));

  return (
    <article className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_8px_24px_-18px_rgba(18,61,45,.45)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm font-bold text-[#064E3B]">{order.id}</p>
          <p className="mt-1 text-xs text-[#64748B]">{placedDate}</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#064E3B]">
          {current ? "Current order" : "Previous order"}
        </span>
      </div>

      <ul className="divide-y divide-[#E2E8F0] px-4 sm:px-6">
        {order.items.map((item) => (
          <li
            key={`${item.product.id}-${item.selectedColor}`}
            className="flex items-center gap-3 py-4"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                sizes="56px"
                className="object-contain p-1"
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
            <p className="shrink-0 text-sm font-bold text-[#064E3B]">
              {formatPrice(item.product.price * item.quantity, order.currency)}
            </p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#E2E8F0] px-4 py-4 sm:px-6">
        <div className="text-xs text-[#64748B]">
          <p className="font-semibold text-[#064E3B]">Delivering to {order.address.label}</p>
          <p>{order.address.city}</p>
        </div>
        <p className="text-right text-sm text-[#64748B]">
          Total{" "}
          <span className="ml-1 text-lg font-extrabold text-[#064E3B]">
            {formatPrice(order.total, order.currency)}
          </span>
        </p>
      </div>
    </article>
  );
}

export default function OrdersPage() {
  const { orders } = useStore();
  const [currentOrder, ...previousOrders] = orders;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 sm:pb-12">
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <header className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#064E3B]">
            <PackageCheck className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-4xl">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Your latest and previous orders placed on this device.
            </p>
          </div>
        </header>

        {currentOrder ? (
          <>
            <section aria-labelledby="current-order-heading" className="space-y-4">
              <h2 id="current-order-heading" className="text-xl font-bold text-[#064E3B]">
                Current order
              </h2>
              <OrderCard order={currentOrder} current />
            </section>

            {previousOrders.length > 0 && (
              <section aria-labelledby="previous-orders-heading" className="space-y-4">
                <h2 id="previous-orders-heading" className="text-xl font-bold text-[#064E3B]">
                  Previous orders
                </h2>
                <div className="space-y-4">
                  {previousOrders.map((order) => (
                    <OrderCard key={order.id} order={order} current={false} />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#064E3B]" />
            <h2 className="mt-4 text-xl font-bold text-[#064E3B]">No orders yet</h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Orders you place will appear here.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-gradient px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(4,120,87,0.8)] transition-all hover:-translate-y-0.5"
            >
              Browse products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
