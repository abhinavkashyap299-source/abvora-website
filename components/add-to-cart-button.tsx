"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { ProductSlug } from "@/data/products";

export function AddToCartButton({ slug }: { slug: ProductSlug }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(slug);
    setAdded(true);
  }

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex min-h-12 w-full items-center justify-center bg-[#20251f] px-7 py-3 text-[10px] font-semibold tracking-[2px] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:w-auto"
      >
        ADD TO SAMPLE BAG
      </button>
      {added && (
        <p role="status" className="mt-4 text-sm text-[#52604d]">
          Added to your sample bag.{" "}
          <Link
            href="/cart"
            className="font-medium underline underline-offset-4"
          >
            View bag
          </Link>
        </p>
      )}
      <p className="mt-3 text-xs leading-5 text-[#77766f]">
        Demo only: this action saves the sample item in this browser. No order
        is placed.
      </p>
    </div>
  );
}
