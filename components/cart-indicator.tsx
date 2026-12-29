"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function CartIndicator() {
  const { itemCount, isReady } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={
        isReady
          ? `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
          : "Shopping bag"
      }
      className="shrink-0 border border-[#20251f] px-3 py-2 text-[9px] tracking-[1px] transition-colors hover:bg-[#20251f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:px-4 sm:text-[10px] sm:tracking-[1.5px]"
    >
      BAG{isReady && itemCount > 0 ? ` (${itemCount})` : ""}
    </Link>
  );
}
