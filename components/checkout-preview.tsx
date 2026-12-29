"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { formatPrice, getProductBySlug } from "@/data/products";
import { useCart } from "@/components/cart-provider";

export function CheckoutPreview() {
  const { items, isReady, itemCount, subtotal } = useCart();
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This is a checkout preview only. Your details were not sent, stored, or used to place an order.",
    );
  }

  if (!isReady) {
    return (
      <p role="status" className="py-12 text-center text-sm text-[#77766f]">
        Loading checkout preview…
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border-y border-[#dedbd2] py-14 text-center">
        <p className="text-lg">Add an item before previewing checkout.</p>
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
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <form
        onSubmit={handleSubmit}
        className="space-y-8"
        aria-describedby="checkout-notice"
      >
        <div className="border border-[#dedbd2] bg-white/40 p-5 sm:p-7">
          <p className="text-[10px] tracking-[2px] text-[#a1804c]">
            CHECKOUT PREVIEW
          </p>
          <h2 className="mt-2 text-xl font-medium">Delivery details</h2>
          <p className="mt-2 text-sm leading-6 text-[#77766f]">
            Form fields are for layout preview only. No details are sent or
            saved.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-medium sm:col-span-2">
              Full name
              <input
                autoComplete="name"
                name="name"
                required
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium">
              Email address
              <input
                autoComplete="email"
                name="email"
                required
                type="email"
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium">
              Phone number
              <input
                autoComplete="tel"
                name="phone"
                required
                type="tel"
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium sm:col-span-2">
              Address
              <textarea
                autoComplete="street-address"
                name="address"
                required
                rows={3}
                className="mt-2 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 py-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium">
              City
              <input
                autoComplete="address-level2"
                name="city"
                required
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium">
              State
              <input
                autoComplete="address-level1"
                name="state"
                required
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
            <label className="text-xs font-medium">
              PIN code
              <input
                autoComplete="postal-code"
                inputMode="numeric"
                name="postalCode"
                required
                className="mt-2 min-h-12 w-full border border-[#dedbd2] bg-[#f8f6f1] px-3 text-sm outline-none focus:border-[#a1804c]"
              />
            </label>
          </div>
        </div>

        <div
          id="checkout-notice"
          className="border-l-2 border-[#a1804c] bg-[#eeece5] p-4 text-xs leading-5 text-[#5f5e56]"
        >
          Demo checkout only. There is no payment integration and no order will
          be placed.
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center border border-[#20251f] px-6 text-[10px] font-semibold tracking-[1.7px] transition-colors hover:bg-[#20251f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:w-auto"
        >
          PREVIEW FORM
        </button>
        {message && (
          <p role="status" className="text-sm leading-6 text-[#52604d]">
            {message}
          </p>
        )}
      </form>

      <aside className="h-fit border border-[#dedbd2] bg-white/40 p-6">
        <h2 className="text-lg font-medium">Order summary preview</h2>
        <ul className="mt-5 space-y-4">
          {items.map((item) => {
            const product = getProductBySlug(item.slug);
            if (!product) {
              return null;
            }

            return (
              <li
                key={`${item.slug}:${item.size ?? "one-size"}`}
                className="flex justify-between gap-4 text-sm"
              >
                <span className="text-[#77766f]">
                  {product.name}
                  {item.size ? ` · Size ${item.size}` : ""} × {item.quantity}
                </span>
                <span className="shrink-0">
                  {formatPrice(product.price * item.quantity)}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex justify-between border-t border-[#dedbd2] pt-4 text-sm font-medium">
          <span>Subtotal preview ({itemCount} items)</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#77766f]">
          Shipping, taxes, and final prices are not configured.
        </p>
      </aside>
    </div>
  );
}
