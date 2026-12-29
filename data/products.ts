export const products = [
  {
    slug: "everyday-stoneware-set",
    name: "Everyday Stoneware Set",
    category: "Kitchen & Dining",
    categoryLabel: "KITCHEN & DINING",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
    shortDescription: "A considered table setting for everyday meals.",
    description:
      "A sample collection piece for the ABVORA kitchen. Its warm, simple look is designed to make everyday meals feel a little more special.",
    details: ["Sample product for layout preview", "Designed for everyday dining", "Final materials and specifications to be confirmed"],
  },
  {
    slug: "soft-weave-cushion-cover",
    name: "Soft Weave Cushion Cover",
    category: "Home & Living",
    categoryLabel: "HOME & LIVING",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    shortDescription: "An easy layer of texture for a calmer space.",
    description:
      "A sample home accent for the ABVORA living collection. A subtle texture and versatile neutral palette help it sit naturally in a modern home.",
    details: ["Sample product for layout preview", "A versatile accent for living spaces", "Final materials and specifications to be confirmed"],
  },
  {
    slug: "daily-care-ritual-set",
    name: "Daily Care Ritual Set",
    category: "Personal Care",
    categoryLabel: "PERSONAL CARE",
    price: 1199,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    shortDescription: "Simple, thoughtful essentials for your daily routine.",
    description:
      "A sample personal care collection piece presented to preview the ABVORA storefront. Product contents and ingredient information will be added when the real catalog is confirmed.",
    details: ["Sample product for layout preview", "A considered addition to a daily routine", "Contents and ingredients to be confirmed"],
  },
] as const;

export type Product = (typeof products)[number];
export type ProductSlug = Product["slug"];

export function isProductSlug(value: unknown): value is ProductSlug {
  return (
    typeof value === "string" &&
    products.some((product) => product.slug === value)
  );
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
