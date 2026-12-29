import type { Metadata } from "next";
import { CollectionShop } from "@/components/collection-shop";

export const metadata: Metadata = {
  title: "Shop Collection | ABVORA",
  description:
    "Browse the ABVORA collection and filter by category, size, colour, and more.",
};

export default function CollectionPage() {
  return (
    <main className="min-h-[65vh] bg-[#f8f6f1] text-[#20251f]">
      <CollectionShop />
    </main>
  );
}
