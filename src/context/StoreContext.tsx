"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Product, PRODUCTS } from "@/data/catalog";
import { CurrencyCode } from "@/lib/utils";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface CustomerOrder {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: CurrencyCode;
  address: SavedAddress;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  isPreloaded?: boolean;
}

interface ToastMessage {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const DEFAULT_SAVED_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-default-home",
    label: "Home",
    fullName: "Ananya Sharma",
    phone: "+91 98765 43210",
    street: "42, 12th Main Road, HAL 2nd Stage, Indiranagar",
    city: "Bengaluru, Karnataka 560038",
    isPreloaded: true,
  },
  {
    id: "addr-default-office",
    label: "Work",
    fullName: "Ananya Sharma",
    phone: "+91 98765 43210",
    street: "Suite 304, Oakwood Pavilion, Church Street",
    city: "Bengaluru, Karnataka 560001",
    isPreloaded: true,
  },
];

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, colorName?: string) => void;
  removeFromCart: (productId: string, colorName?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, colorName?: string) => void;
  clearCart: () => void;
  orders: CustomerOrder[];
  placeOrder: (shippingFee: number) => CustomerOrder;

  // Wishlist
  wishlistIds: string[];
  wishlistProducts: Product[];
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Quick View
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  // Product Comparison
  compareIds: string[];
  compareProducts: Product[];
  isCompareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;

  // Saved Addresses
  addresses: SavedAddress[];
  selectedAddressId: string;
  selectedAddress: SavedAddress;
  selectAddress: (id: string) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => SavedAddress;

  // Currency
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;

  // Toast
  toast: ToastMessage | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: "liraah_cart_v1",
  WISHLIST: "liraah_wishlist_v1",
  COMPARE: "liraah_compare_v1",
  CURRENCY: "liraah_currency_v1",
  ADDRESSES: "liraah_addresses_v1",
  SELECTED_ADDRESS: "liraah_selected_address_v1",
  ORDERS: "liraah_orders_v1",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(["lrh-01", "lrh-03"]);
  const [compareIds, setCompareIds] = useState<string[]>(["lrh-01", "lrh-09"]);
  const [addresses, setAddresses] = useState<SavedAddress[]>(DEFAULT_SAVED_ADDRESSES);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    DEFAULT_SAVED_ADDRESSES[0].id
  );
  const [currency, setCurrencyState] = useState<CurrencyCode>("INR");

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCompareOpen, setCompareOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate client state safely after mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as {
            productId: string;
            quantity: number;
            selectedColor: string;
          }[];
          const restored: CartItem[] = parsed
            .map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;
              return {
                product,
                quantity: Math.max(1, item.quantity),
                selectedColor: item.selectedColor || product.colors[0]?.name || "Standard",
              };
            })
            .filter((x): x is CartItem => x !== null);
          setCart(restored);
        }

        const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
        if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));

        const savedCompare = localStorage.getItem(STORAGE_KEYS.COMPARE);
        if (savedCompare) setCompareIds(JSON.parse(savedCompare));

        const savedAddresses = localStorage.getItem(STORAGE_KEYS.ADDRESSES);
        if (savedAddresses) {
          const parsedAddresses = JSON.parse(savedAddresses) as SavedAddress[];
          if (Array.isArray(parsedAddresses) && parsedAddresses.length > 0) {
            setAddresses(parsedAddresses);
          }
        }

        const savedSelectedAddr = localStorage.getItem(STORAGE_KEYS.SELECTED_ADDRESS);
        if (savedSelectedAddr) setSelectedAddressId(savedSelectedAddr);

        const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
        if (savedOrders) {
          const parsedOrders = JSON.parse(savedOrders) as CustomerOrder[];
          if (Array.isArray(parsedOrders)) setOrders(parsedOrders);
        }

        const savedCurrency = localStorage.getItem(STORAGE_KEYS.CURRENCY);
        if (savedCurrency === "INR" || savedCurrency === "USD") {
          setCurrencyState(savedCurrency);
        }
      } catch {
        // Ignore storage errors gracefully
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Persist updates
  useEffect(() => {
    if (!hydrated) return;
    try {
      const compactCart = cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
      }));
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(compactCart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
    } catch {}
  }, [compareIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
      localStorage.setItem(STORAGE_KEYS.SELECTED_ADDRESS, selectedAddressId);
    } catch {}
  }, [addresses, selectedAddressId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const showToast = useCallback(
    (
      message: string,
      actionLabel?: string,
      onAction?: () => void,
      durationMs = 3600
    ) => {
      const id = Date.now();
      setToast({ id, message, actionLabel, onAction });
      setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, durationMs);
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, code);
    } catch {}
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, colorName?: string) => {
      const chosenColor = colorName || product.colors[0]?.name || "Standard";
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.selectedColor === chosenColor
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, quantity, selectedColor: chosenColor }];
      });
      showToast(`${product.name} added to your bag`, "View Bag", () => setCartOpen(true), 1000);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, colorName?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && (!colorName || item.selectedColor === colorName))
      )
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number, colorName?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, colorName);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId && (!colorName || item.selectedColor === colorName)
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const compareProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));
  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const placeOrder = useCallback(
    (shippingFee: number): CustomerOrder => {
      const order: CustomerOrder = {
        id: `LRH-${Date.now()}`,
        createdAt: new Date().toISOString(),
        items: cart.map((item) => ({ ...item })),
        subtotal: cartSubtotal,
        shippingFee,
        total: cartSubtotal + shippingFee,
        currency,
        address: { ...selectedAddress },
      };
      setOrders((previousOrders) => [order, ...previousOrders]);
      setCart([]);
      return order;
    },
    [cart, cartSubtotal, currency, selectedAddress]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        const next = exists ? prev.filter((id) => id !== product.id) : [product.id, ...prev];
        showToast(
          exists
            ? `Removed ${product.name} from Wishlist`
            : `Saved ${product.name} to Wishlist`,
          "View Wishlist",
          () => setWishlistOpen(true)
        );
        return next;
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleCompare = useCallback(
    (product: Product) => {
      setCompareIds((prev) => {
        if (prev.includes(product.id)) {
          showToast(`Removed ${product.name} from comparison`);
          return prev.filter((id) => id !== product.id);
        }
        if (prev.length >= 3) {
          showToast("You can compare up to 3 products at once", "Compare Now", () =>
            setCompareOpen(true)
          );
          return prev;
        }
        showToast(`${product.name} added to compare`, "Compare", () => setCompareOpen(true));
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);
  const isInCompare = useCallback(
    (productId: string) => compareIds.includes(productId),
    [compareIds]
  );

  const selectAddress = useCallback(
    (id: string) => {
      setSelectedAddressId(id);
      const found = addresses.find((a) => a.id === id);
      if (found) {
        showToast(`Delivery address switched to ${found.label}`);
      }
    },
    [addresses, showToast]
  );

  const addAddress = useCallback(
    (input: Omit<SavedAddress, "id">): SavedAddress => {
      const created: SavedAddress = {
        ...input,
        id: `addr-${Date.now()}`,
      };
      setAddresses((prev) => [created, ...prev]);
      setSelectedAddressId(created.id);
      showToast(`Saved "${created.label}" delivery address`);
      return created;
    },
    [showToast]
  );

  const openQuickView = useCallback((product: Product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        orders,
        placeOrder,
        wishlistIds,
        wishlistProducts,
        isWishlistOpen,
        setWishlistOpen,
        toggleWishlist,
        isInWishlist,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        compareIds,
        compareProducts,
        isCompareOpen,
        setCompareOpen,
        toggleCompare,
        clearCompare,
        isInCompare,
        addresses,
        selectedAddressId,
        selectedAddress,
        selectAddress,
        addAddress,
        currency,
        setCurrency,
        toast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return ctx;
}
