export type Product = {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  mrp: number;
  color: string;
  sizes: readonly string[];
  variants: readonly { size: string; sku: string }[];
  image: string;
  shortDescription: string;
  description: string;
  details: readonly string[];
  gender?: string;
  sleeve?: string;
  fabric?: string;
  occasion?: readonly string[];
  fit?: string;
  newArrival?: boolean;
  recommendedRank?: number;
};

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
    gender: "Men",
    sleeve: "Half Sleeve",
    fabric: "Cotton",
    occasion: ["Casual"],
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
] as const satisfies readonly Product[];

export type ProductSlug = (typeof products)[number]["slug"];
export type CatalogProduct = Product & { slug: ProductSlug };
export const catalogProducts: readonly CatalogProduct[] = products;

export function isProductSlug(value: unknown): value is ProductSlug {
  return (
    typeof value === "string" &&
    products.some((product) => product.slug === value)
  );
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
