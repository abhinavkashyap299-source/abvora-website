import type { Metadata } from "next";
import { WishlistContent } from "@/components/wishlist-content";

export const metadata: Metadata = {
  title: "Wishlist | ABVORA",
  description: "Return to the ABVORA pieces you have saved.",
};

export default function WishlistPage() {
  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-12 text-[#20251f] sm:px-10 sm:py-16">
      <p className="text-[10px] tracking-[3px] text-[#a1804c]">
        YOUR SAVED EDIT
      </p>
      <h1 className="mt-3 text-3xl font-light sm:text-4xl">Wishlist</h1>
      <div className="mt-10">
        <WishlistContent />
      </div>
    </main>
  );
}
