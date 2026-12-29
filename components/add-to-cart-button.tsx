"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { ProductSlug } from "@/data/products";

export function AddToCartButton({
  slug,
  sizes,
}: {
  slug: ProductSlug;
  sizes: readonly string[];
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? "");

  function handleAdd() {
    addItem(slug, selectedSize || undefined);
    setAdded(true);
  }

  return (
    <div className="mt-8">
      {sizes.length > 0 && (
        <fieldset>
          <legend className="text-[10px] font-medium uppercase tracking-[1.5px]">
            Select size
          </legend>
          <div className="mt-3 flex gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
                className={`min-h-10 min-w-10 border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#a1804c] ${
                  selectedSize === size
                    ? "border-[#20251f] bg-[#20251f] text-white"
                    : "border-[#dedbd2] hover:border-[#20251f]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <button
        type="button"
        onClick={handleAdd}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-[#20251f] px-7 py-3 text-[10px] font-semibold tracking-[2px] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:w-auto"
      >
        ADD TO BAG
      </button>
      {added && (
        <p role="status" className="mt-4 text-sm text-[#52604d]">
          Added size {selectedSize} to your bag.{" "}
          <Link
            href="/cart"
            className="font-medium underline underline-offset-4"
          >
            View bag
          </Link>
        </p>
      )}
      <p className="mt-3 text-xs leading-5 text-[#77766f]">
        Your bag is saved in this browser. Checkout is a preview and will not
        place an order.
      </p>
    </div>
  );
}
