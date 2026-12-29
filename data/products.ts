export const products = [
  {
    slug: "mens-cotton-polo-t-shirt",
    name: "Men's Cotton Polo T-Shirt",
    category: "Men's Apparel",
    categoryLabel: "MEN'S APPAREL",
    price: 599,
    mrp: 1299,
    color: "Maroon",
    sizes: ["M", "L", "XL"],
    variants: [
      { size: "M", sku: "ATE-PT-MEN-MRN-M-1" },
      { size: "L", sku: "ATE-PT-MEN-MRN-L-1" },
      { size: "XL", sku: "ATE-PT-MEN-MRN-XL-1" },
    ],
    image: "/images/mens-cotton-polo-maroon.webp",
    shortDescription:
      "A maroon cotton polo with a collared neck and half sleeves for comfortable everyday casual wear.",
    description:
      "Men's maroon cotton polo T-shirt with a collared neck and half sleeves, designed for comfortable everyday casual wear. Check the garment label for specific wash and care instructions.",
    details: [
      "Color: Maroon",
      "Available sizes: M, L, XL",
      "SKU (M): ATE-PT-MEN-MRN-M-1",
      "SKU (L): ATE-PT-MEN-MRN-L-1",
      "SKU (XL): ATE-PT-MEN-MRN-XL-1",
    ],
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
