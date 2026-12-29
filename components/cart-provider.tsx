"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  catalogProducts,
  isProductSlug,
  type ProductSlug,
} from "@/data/products";

export type CartItem = {
  slug: ProductSlug;
  size?: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isReady: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (slug: ProductSlug, size?: string) => void;
  setQuantity: (slug: ProductSlug, size: string | undefined, quantity: number) => void;
  removeItem: (slug: ProductSlug, size?: string) => void;
  clearCart: () => void;
};

type CartSnapshot = {
  serialized: string | null;
  isReady: boolean;
};

const STORAGE_KEY = "abvora-cart-v1";
const MAX_QUANTITY = 99;
const SERVER_SNAPSHOT: CartSnapshot = {
  serialized: null,
  isReady: false,
};
const listeners = new Set<() => void>();
let currentSnapshot: CartSnapshot | undefined;
const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (!("slug" in value) || !("quantity" in value)) {
    return false;
  }

  const product = catalogProducts.find((entry) => entry.slug === value.slug);
  const size = "size" in value ? value.size : undefined;

  return (
    isProductSlug(value.slug) &&
    product !== undefined &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    value.quantity <= MAX_QUANTITY &&
    (size === undefined ||
      (typeof size === "string" &&
        product.sizes.some((availableSize) => availableSize === size)))
  );
}

function getSnapshot(): CartSnapshot {
  if (!currentSnapshot) {
    try {
      currentSnapshot = {
        serialized: window.localStorage.getItem(STORAGE_KEY) ?? "[]",
        isReady: true,
      };
    } catch (error) {
      console.error("Unable to read the saved ABVORA cart.", error);
      currentSnapshot = { serialized: "[]", isReady: true };
    }
  }

  return currentSnapshot;
}

function getServerSnapshot(): CartSnapshot {
  return SERVER_SNAPSHOT;
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) {
    return;
  }

  currentSnapshot = {
    serialized: event.newValue ?? "[]",
    isReady: true,
  };
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function parseCart(serialized: string | null): CartItem[] {
  if (!serialized) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved cart data must be an array.");
    }

    return parsed.filter(isCartItem);
  } catch (error) {
    console.error("Unable to parse the saved ABVORA cart.", error);
    return [];
  }
}

function saveCart(items: CartItem[]) {
  const serialized = JSON.stringify(items);
  currentSnapshot = { serialized, isReady: true };

  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Unable to save the ABVORA cart in this browser.", error);
  }

  notifyListeners();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const items = useMemo(
    () => parseCart(snapshot.serialized),
    [snapshot.serialized],
  );

  const addItem = useCallback((slug: ProductSlug, size?: string) => {
    const currentItems = parseCart(getSnapshot().serialized);
    const existingItem = currentItems.find(
      (item) => item.slug === slug && item.size === size,
    );

    if (existingItem) {
      saveCart(
        currentItems.map((item) =>
          item.slug === slug && item.size === size
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
            : item,
        ),
      );
      return;
    }

    saveCart([
      ...currentItems,
      { slug, ...(size ? { size } : {}), quantity: 1 },
    ]);
  }, []);

  const setQuantity = useCallback(
    (slug: ProductSlug, size: string | undefined, quantity: number) => {
      const currentItems = parseCart(getSnapshot().serialized);
      if (quantity <= 0) {
        saveCart(
          currentItems.filter(
            (item) => item.slug !== slug || item.size !== size,
          ),
        );
        return;
      }

      saveCart(
        currentItems.map((item) =>
          item.slug === slug && item.size === size
            ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
            : item,
        ),
      );
    },
    [],
  );

  const removeItem = useCallback((slug: ProductSlug, size?: string) => {
    const currentItems = parseCart(getSnapshot().serialized);
    saveCart(
      currentItems.filter(
        (item) => item.slug !== slug || item.size !== size,
      ),
    );
  }, []);

  const clearCart = useCallback(() => saveCart([]), []);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => {
    const product = catalogProducts.find((entry) => entry.slug === item.slug);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  const value = useMemo(
    () => ({
      items,
      isReady: snapshot.isReady,
      itemCount,
      subtotal,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      snapshot.isReady,
      itemCount,
      subtotal,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
