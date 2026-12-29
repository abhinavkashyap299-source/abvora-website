"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { isProductSlug, type ProductSlug } from "@/data/products";

type WishlistContextValue = {
  slugs: ProductSlug[];
  isWishlisted: (slug: ProductSlug) => boolean;
  toggleWishlist: (slug: ProductSlug) => void;
};

const STORAGE_KEY = "abvora-wishlist-v1";
const SERVER_SNAPSHOT: ProductSlug[] = [];
const listeners = new Set<() => void>();
let currentSnapshot: ProductSlug[] | undefined;
const WishlistContext = createContext<WishlistContextValue | null>(null);

function parseWishlist(serialized: string | null): ProductSlug[] {
  if (!serialized) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved ABVORA wishlist data must be an array.");
    }

    return [...new Set(parsed.filter(isProductSlug))];
  } catch (error) {
    console.error("Unable to parse the saved ABVORA wishlist.", error);
    return [];
  }
}

function getSnapshot(): ProductSlug[] {
  if (!currentSnapshot) {
    try {
      currentSnapshot = parseWishlist(
        window.localStorage.getItem(STORAGE_KEY),
      );
    } catch (error) {
      console.error("Unable to read the saved ABVORA wishlist.", error);
      currentSnapshot = [];
    }
  }

  return currentSnapshot;
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) {
    return;
  }

  currentSnapshot = parseWishlist(event.newValue);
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

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function toggleWishlist(slug: ProductSlug) {
  const current = getSnapshot();
  const next = current.includes(slug)
    ? current.filter((entry) => entry !== slug)
    : [...current, slug];
  currentSnapshot = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.error("Unable to save the ABVORA wishlist in this browser.", error);
  }

  notifyListeners();
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const slugs = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const toggle = useCallback((slug: ProductSlug) => toggleWishlist(slug), []);
  const value = useMemo(
    () => ({
      slugs,
      isWishlisted: (slug: ProductSlug) => slugs.includes(slug),
      toggleWishlist: toggle,
    }),
    [slugs, toggle],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }

  return context;
}
