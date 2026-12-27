"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  PackageCheck,
  ChevronRight,
  Store,
  Search,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/BrandLogo";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/best-sellers", label: "Best Sellers" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setCartOpen, wishlistIds, setWishlistOpen } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    setMobileMenuOpen(false);
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "glass-nav border-[#E2E8F0]/80 shadow-[0_12px_32px_-24px_rgba(6,78,59,0.45)]"
            : "border-transparent bg-white/80 backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:px-6 lg:px-8",
            scrolled ? "h-[62px] sm:h-[70px]" : "h-[68px] sm:h-[78px]"
          )}
        >
          {/* Left: Mobile menu + logo */}
          <div className="flex min-w-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-95 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5.5 w-5.5" />
            </button>
            <Link
              href="/"
              className="flex items-center rounded-xl px-1 py-1"
              aria-label="LIRAAH Home"
            >
              <BrandLogo className="shrink-0" />
            </Link>
          </div>

          {/* Right: nav, search, actions */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <nav
              className="hidden items-center gap-0.5 lg:flex"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative px-3.5 py-2 text-[15px] transition-colors duration-200",
                      isActive
                        ? "font-semibold text-[#064E3B]"
                        : "font-medium text-[#64748B] hover:text-[#064E3B]"
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-x-3.5 -bottom-[5px] h-[2px] rounded-full bg-emerald-gradient"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="absolute inset-x-3.5 -bottom-[5px] h-[2px] origin-left scale-x-0 rounded-full bg-[#047857]/50 transition-transform duration-300 group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <form
              onSubmit={submitSearch}
              role="search"
              className="ml-1.5 hidden items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pl-3 transition-all duration-300 focus-within:border-[#047857]/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-[#047857]/10 xl:flex"
            >
              <Search className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
              <label htmlFor="navbar-search" className="sr-only">
                Search products
              </label>
              <input
                id="navbar-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search"
                className="h-9 w-28 bg-transparent px-2 text-sm text-[#064E3B] transition-[width] duration-300 placeholder:text-[#64748B] focus:w-40 focus:outline-none 2xl:w-36 2xl:focus:w-52"
              />
            </form>

            <Link
              href="/shop"
              className="hidden h-11 w-11 items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] sm:inline-flex xl:hidden"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </Link>

            <Link
              href="/orders"
              className="hidden items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-2 text-sm font-medium text-[#064E3B] transition-colors hover:bg-[#D1FAE5] xl:inline-flex"
              title="My Orders"
            >
              <PackageCheck className="h-4 w-4 text-[#047857]" />
              <span>My Orders</span>
            </Link>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#064E3B] transition-colors hover:bg-[#ECFDF5] active:scale-95"
              aria-label={`Wishlist (${wishlistIds.length} saved items)`}
            >
              <Heart className="h-5 w-5" />
              <AnimatePresence>
                {wishlistIds.length > 0 && (
                  <motion.span
                    key={wishlistIds.length}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 22 }}
                    className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-gradient px-1 text-[10px] font-bold text-white ring-2 ring-white"
                  >
                    {wishlistIds.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link
              href="/account"
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full transition-colors sm:inline-flex",
                pathname.startsWith("/account")
                  ? "bg-[#D1FAE5] text-[#064E3B]"
                  : "text-[#064E3B] hover:bg-[#ECFDF5]"
              )}
              aria-label="Your Account"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="group relative ml-0.5 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-emerald-gradient px-3.5 text-white shadow-[0_12px_26px_-16px_rgba(4,120,87,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-14px_rgba(4,120,87,0.75)] active:translate-y-0 active:scale-95 sm:px-4"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-rotate-6" />
              <span className="text-sm font-semibold">Bag</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={cartCount}
                  initial={{ y: -10, opacity: 0, scale: 0.7 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 10, opacity: 0, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 520, damping: 26 }}
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums",
                    cartCount > 0
                      ? "bg-white text-[#047857]"
                      : "bg-white/15 text-white/90"
                  )}
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#064E3B]/35 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 340 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#ECFDF5] text-[#064E3B] transition-colors hover:bg-[#D1FAE5] active:scale-95"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-1.5 overflow-y-auto px-4 py-5">
                <form
                  onSubmit={submitSearch}
                  role="search"
                  className="mb-4 flex items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] pl-3.5 transition-colors focus-within:border-[#047857]/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-[#047857]/10"
                >
                  <Search className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                  <label htmlFor="mobile-search" className="sr-only">
                    Search products
                  </label>
                  <input
                    id="mobile-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search products"
                    className="h-12 w-full bg-transparent px-2.5 text-base text-[#064E3B] placeholder:text-[#64748B] focus:outline-none"
                  />
                </form>

                <p className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Browse store
                </p>
                {NAV_LINKS.map((link) => {
                  const isActive = pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] transition-colors",
                        isActive
                          ? "bg-[#ECFDF5] font-semibold text-[#064E3B]"
                          : "font-medium text-[#064E3B] hover:bg-[#F8FAFC]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className={cn(
                          "h-5 w-5",
                          isActive ? "text-[#047857]" : "text-[#94A3B8]"
                        )}
                      />
                    </Link>
                  );
                })}

                <div className="my-4 border-t border-[#E2E8F0]" />

                <p className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Your activity
                </p>

                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-2xl bg-[#ECFDF5] px-4 py-3.5 text-left text-base font-semibold text-[#064E3B]"
                >
                  <span className="flex items-center gap-3">
                    <PackageCheck className="h-5 w-5 text-[#047857]" />
                    My Orders
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#047857]" />
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[#064E3B] hover:bg-[#F8FAFC]"
                >
                  <span className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-[#047857]" />
                    Saved Wishlist ({wishlistIds.length})
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#94A3B8]" />
                </Link>

                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[#064E3B] hover:bg-[#F8FAFC]"
                >
                  <span className="flex items-center gap-3">
                    <User className="h-5 w-5 text-[#047857]" />
                    Account &amp; Saved Addresses
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#94A3B8]" />
                </Link>

                <Link
                  href="/support"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[#064E3B] hover:bg-[#F8FAFC]"
                >
                  <span>Help &amp; Support</span>
                  <ChevronRight className="h-5 w-5 text-[#94A3B8]" />
                </Link>
              </div>

              <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm text-[#64748B]">
                Need help? Call or email{" "}
                <span className="font-semibold text-[#064E3B]">care@liraah.com</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 items-center border-t border-[#E2E8F0]/80 bg-white/90 px-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-10px_30px_-18px_rgba(6,78,59,0.35)] backdrop-blur-xl sm:hidden"
      >
        <Link
          href="/shop"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] transition-colors",
            pathname.startsWith("/shop")
              ? "bg-[#ECFDF5] font-semibold text-[#064E3B]"
              : "font-medium text-[#64748B]"
          )}
        >
          <Store className="h-5 w-5" />
          <span>Shop</span>
        </Link>

        <Link
          href="/orders"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] transition-colors",
            pathname.startsWith("/orders")
              ? "bg-[#ECFDF5] font-semibold text-[#064E3B]"
              : "font-medium text-[#64748B]"
          )}
        >
          <PackageCheck className="h-5 w-5" />
          <span>Orders</span>
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-semibold text-[#064E3B]"
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#047857] px-1 text-[9px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <span>Bag</span>
        </button>
      </nav>
    </>
  );
}
