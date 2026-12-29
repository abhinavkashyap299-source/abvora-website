"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { useWishlist } from "@/components/wishlist-provider";
import { catalogProducts } from "@/data/products";

export function WishlistContent() {
  const { slugs } = useWishlist();
  const savedProducts = catalogProducts.filter((product) =>
    slugs.includes(product.slug),
  );

  if (savedProducts.length === 0) {
    return (
      <div className="border-y border-[#dedbd2] py-14 text-center">
        <p className="text-lg">Your wishlist is empty.</p>
        <p className="mt-2 text-sm text-[#77766f]">
          Save pieces you love and find them here.
        </p>
        <Link
          href="/collection"
          className="mt-7 inline-flex min-h-12 items-center bg-[#20251f] px-7 text-[10px] font-semibold tracking-[2px] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
        >
          EXPLORE COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`grid justify-items-center gap-7 ${
        savedProducts.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""
      }`}
    >
      {savedProducts.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          eager={index === 0}
        />
      ))}
    </div>
  );
}
