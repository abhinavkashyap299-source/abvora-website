"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, getProductBySlug } from "@/data/products";
import { useCart } from "@/components/cart-provider";

export function CartContents() {
  const { items, isReady, itemCount, subtotal, setQuantity, removeItem } =
    useCart();

  if (!isReady) {
    return (
      <p role="status" className="py-12 text-center text-sm text-[#77766f]">
        Loading your bag…
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border-y border-[#dedbd2] py-14 text-center">
        <p className="text-lg">Your bag is empty.</p>
        <p className="mt-2 text-sm text-[#77766f]">
          Explore the collection and save a size to your bag.
        </p>
        <Link
          href="/collection"
          className="mt-7 inline-flex min-h-12 items-center bg-[#20251f] px-7 text-[10px] font-semibold tracking-[2px] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
        >
          SHOP COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="divide-y divide-[#dedbd2] border-y border-[#dedbd2]">
        {items.map((item) => {
          const product = getProductBySlug(item.slug);
          if (!product) {
            return null;
          }

          return (
            <article
              key={`${item.slug}:${item.size ?? "one-size"}`}
              className="grid gap-4 py-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6"
            >
              <Link
                href={`/products/${product.slug}`}
                aria-label={`View ${product.name}`}
                className="relative block h-48 overflow-hidden bg-[#eeece5] sm:h-36"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  loading="eager"
                  sizes="150px"
                  className="object-contain"
                />
              </Link>
              <div className="flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] tracking-[1.5px] text-[#a1804c]">
                      {product.categoryLabel}
                    </p>
                    <h2 className="mt-2 text-lg font-medium">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-[#a1804c]"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    {item.size && (
                      <p className="mt-1 text-xs text-[#77766f]">
                        Size: {item.size} · {product.color}
                      </p>
                    )}
                    <p className="mt-2 text-sm text-[#77766f]">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <p className="text-sm font-medium">
                    {formatPrice(product.price * item.quantity)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center border border-[#dedbd2]">
                    <button
                      type="button"
                      aria-label={`Decrease ${product.name} quantity`}
                      onClick={() =>
                        setQuantity(item.slug, item.size, item.quantity - 1)
                      }
                      className="min-h-10 min-w-10 hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-[#a1804c]"
                    >
                      −
                    </button>
                    <span
                      aria-label={`Quantity ${item.quantity}`}
                      className="min-w-10 text-center text-sm"
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${product.name} quantity`}
                      onClick={() =>
                        setQuantity(item.slug, item.size, item.quantity + 1)
                      }
                      disabled={item.quantity >= 99}
                      className="min-h-10 min-w-10 hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-[#a1804c] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug, item.size)}
                    className="text-[10px] uppercase tracking-[1px] text-[#77766f] underline underline-offset-4 hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <aside className="h-fit border border-[#dedbd2] bg-white/40 p-6">
        <h2 className="text-lg font-medium">Bag summary</h2>
        <div className="mt-5 flex justify-between gap-4 text-sm text-[#77766f]">
          <span>Items ({itemCount})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="mt-4 flex justify-between border-t border-[#dedbd2] pt-4 text-sm font-medium">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#77766f]">
          Checkout is a preview only. Shipping and taxes are not configured,
          and no order will be placed.
        </p>
        <Link
          href="/checkout"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-[#20251f] px-5 text-[10px] font-semibold tracking-[1.5px] text-white transition-colors hover:bg-[#343b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
        >
          PREVIEW CHECKOUT
        </Link>
      </aside>
    </div>
  );
}
