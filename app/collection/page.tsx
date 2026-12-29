import { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionShop } from "@/components/collection-shop";

export const metadata: Metadata = {
  title: "Shop Collection | ABVORA",
  description:
    "Explore ABVORA apparel, bags, home accents, kitchen essentials, and curated gifting by class and category.",
};

export default function CollectionPage() {
  return (
    <main className="min-h-[65vh] bg-[#f8f6f1] text-[#20251f]">
      <Suspense
        fallback={
          <section className="mx-auto min-h-[65vh] max-w-7xl px-5 py-16 text-sm text-[#77766f] sm:px-10">
            Loading the ABVORA collection…
          </section>
        }
      >
        <CollectionShop />
      </Suspense>
    </main>
  );
}
