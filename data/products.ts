import type { NiceClass } from "@/data/classes";

export type Product = {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  niceClass?: NiceClass;
  department?: string;
  subCategory?: string;
  price: number;
  mrp: number;
  color: string;
  sizes: readonly string[];
  variants: readonly { size: string; sku: string }[];
  image: string;
  images?: readonly string[];
  shortDescription: string;
  description: string;
  details: readonly string[];
  material?: string;
  subType?: string;
  space?: string | readonly string[];
  careInstructions?: string;
  designStyle?: string;
  keyFeatures?: readonly string[];
  setsAndPieces?: string;
  dimensions?: readonly {
    variant: string;
    includes?: string;
    inches?: string;
    cm?: string;
  }[];
  aboutPoints?: readonly string[];
  faqs?: readonly { question: string; answer: string }[];
  dispatchTimeline?: string;
  deliveryTimeline?: string;
  qualityCheck?: string;
  availability?: "available" | "coming-soon";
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
    niceClass: 25,
    department: "Apparel",
    subCategory: "Men's Clothing",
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
    material: "Cotton",
    subType: "Polo T-Shirt",
    space: "Everyday Wardrobe",
    designStyle: "Everyday Essentials",
    availability: "available",
    shortDescription:
      "A maroon cotton polo with a collared neck and half sleeves for comfortable everyday casual wear.",
    description:
      "Men's maroon cotton polo T-shirt with a collared neck and half sleeves, designed for comfortable everyday casual wear. Check the garment label for specific wash and care instructions.",
    careInstructions: "Check the garment label for specific wash and care instructions.",
    keyFeatures: [
      "Maroon cotton fabric",
      "Collared neckline",
      "Half sleeves",
      "Available in sizes M, L, and XL",
    ],
    setsAndPieces: "1 polo T-shirt",
    aboutPoints: [
      "Cotton fabric in maroon.",
      "Collared neckline and half sleeves.",
      "Available in sizes M, L, and XL.",
    ],
    faqs: [
      {
        question: "What material is this polo made from?",
        answer: "This product is listed as cotton.",
      },
      {
        question: "Which sizes are available?",
        answer: "The available sizes are M, L, and XL.",
      },
      {
        question: "How should I care for this garment?",
        answer: "Check the garment label for specific wash and care instructions.",
      },
    ],
    dispatchTimeline: "Expected within 2–3 working days",
    deliveryTimeline: "Delivery estimate varies by destination",
    qualityCheck: "Quality check before dispatch",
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
