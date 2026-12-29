import type { Metadata } from "next";
import { CheckoutPreview } from "@/components/checkout-preview";

export const metadata: Metadata = {
  title: "Checkout Preview | ABVORA Sample Store",
  description:
    "Preview the ABVORA checkout layout. No payment or order submission is enabled.",
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-12 sm:px-10 sm:py-16">
      <p className="text-[10px] tracking-[3px] text-[#a1804c]">
        CHECKOUT PREVIEW
      </p>
      <h1 className="mt-3 text-3xl font-light sm:text-4xl">Delivery details</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77766f]">
        This page is a layout preview only. It does not submit orders, collect
        payment, or send or save the information entered.
      </p>
      <div className="mt-10">
        <CheckoutPreview />
      </div>
    </main>
  );
}
