"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { BagIcon } from "@/components/store-icons";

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
      className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:size-10"
    >
      <BagIcon className="size-5" />
      {isReady && itemCount > 0 && (
        <span className="absolute right-0 top-0 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#ad8950] px-1 text-[9px] font-semibold text-white">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
