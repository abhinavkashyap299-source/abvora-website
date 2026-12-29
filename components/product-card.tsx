"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { BagIcon, HeartIcon } from "@/components/store-icons";
import { useWishlist } from "@/components/wishlist-provider";
import {
  formatPrice,
  type CatalogProduct,
} from "@/data/products";

export function ProductCard({
  product,
  eager = false,
}: {
  product: CatalogProduct;
  eager?: boolean;
}) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [added, setAdded] = useState(false);
  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const wishlisted = isWishlisted(product.slug);

  function addToBag() {
    addItem(product.slug, selectedSize || undefined);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="group w-full max-w-xl">
      <div className="relative">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block h-[320px] overflow-hidden bg-[#f8f6f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:h-[360px]"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 576px) 100vw, 576px"
            className="object-contain object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute left-3 top-3 bg-[#20251f] px-2.5 py-1.5 text-[9px] font-semibold tracking-[1px] text-white">
            {discount}% OFF
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-[#f8f6f1]/95 text-[#20251f] shadow-sm transition-colors hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
        >
          <HeartIcon className="size-5" filled={wishlisted} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 bg-[#f8f6f1]/95 p-2 shadow-sm">
          <div
            role="group"
            aria-label="Choose size"
            className="flex flex-wrap items-center gap-1.5"
          >
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-label={`Select size ${size}`}
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
                className={`min-h-8 min-w-8 border px-2 text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-[#a1804c] ${
                  selectedSize === size
                    ? "border-[#20251f] bg-[#20251f] text-white"
                    : "border-[#dedbd2] hover:border-[#20251f]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={addToBag}
            aria-label={`Add ${product.name}, size ${selectedSize || "one size"}, to bag`}
            className="inline-flex size-9 shrink-0 items-center justify-center bg-[#20251f] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
          >
            <BagIcon className="size-5" />
          </button>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 py-5">
        <div>
          <p className="text-[9px] tracking-[2px] text-[#a1804c]">
            {product.categoryLabel}
          </p>
          {(product.material ?? product.fabric) && (
            <p className="mt-1 text-[10px] text-[#77766f]">
              {product.material ?? product.fabric}
            </p>
          )}
          <h3 className="mt-2 text-lg font-medium">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-[#a1804c]"
            >
              {product.name}
            </Link>
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-medium text-[#20251f]">
              {formatPrice(product.price)}
            </span>
            <span className="text-[#77766f] line-through">
              {formatPrice(product.mrp)}
            </span>
            {discount > 0 && (
              <span className="font-medium text-[#a1804c]">{discount}% off</span>
            )}
          </div>
          {added && (
            <p role="status" className="mt-2 text-xs text-[#52604d]">
              Added to bag · size {selectedSize || "one size"}
            </p>
          )}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="shrink-0 border-b border-[#a1804c] pb-1 text-[9px] font-medium tracking-[1px] transition-colors hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:text-[10px]"
        >
          VIEW DETAILS
        </Link>
      </div>
    </article>
  );
}
