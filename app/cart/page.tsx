import type { Metadata } from "next";
import { CartContents } from "@/components/cart-contents";

export const metadata: Metadata = {
  title: "Shopping Bag | ABVORA",
  description: "Review the products saved in your ABVORA shopping bag.",
};

export default function CartPage() {
  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-12 sm:px-10 sm:py-16">
      <p className="text-[10px] tracking-[3px] text-[#a1804c]">
        YOUR SELECTION
      </p>
      <h1 className="mt-3 text-3xl font-light sm:text-4xl">Shopping bag</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77766f]">
        Your bag is saved in this browser. Checkout is a preview only and does
        not place orders.
      </p>
      <div className="mt-10">
        <CartContents />
      </div>
    </main>
  );
}
