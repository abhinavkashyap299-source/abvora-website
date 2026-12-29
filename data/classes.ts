export type NiceClass = 18 | 20 | 21 | 25 | 35;

export type NiceClassGroup = {
  niceClass: NiceClass;
  name: string;
  department: string;
  description: string;
  image: string;
  subCategories: readonly string[];
};

const categoryImage = (filename: string) =>
  `/images/categories/${filename}.svg`;

export const niceClassGroups = [
  {
    niceClass: 25,
    name: "Apparel & Wearables",
    department: "Apparel",
    description: "Comfort-led pieces for daily wear and easy dressing.",
    image: categoryImage("class-25-apparel"),
    subCategories: [
      "Polo T-Shirts",
      "Casual T-Shirts",
      "Men's Apparel",
      "Everyday Basics",
    ],
  },
  {
    niceClass: 18,
    name: "Bags & Everyday Carry",
    department: "Bags & Carry",
    description: "Useful carry pieces for commutes, trips, and daily plans.",
    image: categoryImage("class-18-bags"),
    subCategories: [
      "Tote Bags",
      "Backpacks",
      "Travel Pouches",
      "Wallets & Organizers",
    ],
  },
  {
    niceClass: 20,
    name: "Home Decor & Furniture",
    department: "Home Decor",
    description: "Considered accents for living spaces and entryways.",
    image: categoryImage("class-20-decor"),
    subCategories: [
      "Wall Decor & Key Holders",
      "Mirrors",
      "Photo Frames",
      "Cushions & Covers",
      "Accent Furniture",
    ],
  },
  {
    niceClass: 21,
    name: "Kitchen, Dining & Bath",
    department: "Kitchen & Bath",
    description: "Everyday pieces for serving, storing, and refreshing.",
    image: categoryImage("class-21-kitchen"),
    subCategories: [
      "Mugs & Drinkware",
      "Airtight Jars & Storage",
      "Trays & Platters",
      "Vases & Planters",
      "Bath Accessories & Organisers",
    ],
  },
  {
    niceClass: 35,
    name: "ABVORA Curated Store & Gifting",
    department: "Curated Gifting",
    description: "Thoughtful collections for personal and group gifting.",
    image: categoryImage("class-35-gifting"),
    subCategories: [
      "Gift Sets",
      "Festive Hampers",
      "Curated Collections",
      "Bulk & Corporate Gifting",
    ],
  },
] as const satisfies readonly NiceClassGroup[];

export type CategoryPill = {
  label: string;
  niceClass?: NiceClass;
  image: string;
  matches: readonly string[];
};

export const categoryPills = [
  {
    label: "Polo T-Shirts",
    niceClass: 25,
    image: categoryImage("class-25-apparel"),
    matches: ["Polo T-Shirts"],
  },
  {
    label: "Tote & Travel Bags",
    niceClass: 18,
    image: categoryImage("class-18-bags"),
    matches: ["Tote Bags", "Backpacks", "Travel Pouches"],
  },
  {
    label: "Wall Decor & Key Holders",
    niceClass: 20,
    image: categoryImage("class-20-decor"),
    matches: ["Wall Decor & Key Holders"],
  },
  {
    label: "Lamps & Lighting",
    image: categoryImage("class-20-decor"),
    matches: ["Lamps & Lighting"],
  },
  {
    label: "Mugs & Drinkware",
    niceClass: 21,
    image: categoryImage("class-21-kitchen"),
    matches: ["Mugs & Drinkware"],
  },
  {
    label: "Jars & Storage",
    niceClass: 21,
    image: categoryImage("class-21-kitchen"),
    matches: ["Airtight Jars & Storage"],
  },
  {
    label: "Vases & Planters",
    niceClass: 21,
    image: categoryImage("class-21-kitchen"),
    matches: ["Vases & Planters"],
  },
  {
    label: "Cushions & Throws",
    niceClass: 20,
    image: categoryImage("class-20-decor"),
    matches: ["Cushions & Covers"],
  },
  {
    label: "Bath Accessories",
    niceClass: 21,
    image: categoryImage("class-21-kitchen"),
    matches: ["Bath Accessories & Organisers"],
  },
  {
    label: "Gift Sets",
    niceClass: 35,
    image: categoryImage("class-35-gifting"),
    matches: ["Gift Sets"],
  },
] as const satisfies readonly CategoryPill[];

export const spaceCollections = [
  {
    label: "Everyday Wardrobe",
    image: categoryImage("class-25-apparel"),
    space: "Everyday Wardrobe",
  },
  {
    label: "Living & Entryway",
    image: categoryImage("class-20-decor"),
    space: "Living & Entryway",
  },
  {
    label: "Dining & Kitchen",
    image: categoryImage("class-21-kitchen"),
    space: "Dining & Kitchen",
  },
  {
    label: "Thoughtful Gifting",
    image: categoryImage("class-35-gifting"),
    space: "Thoughtful Gifting",
  },
] as const;

export const designStyles = [
  "Minimal",
  "Modern",
  "Classic",
  "Handcrafted",
  "Everyday Essentials",
] as const;

export function classCollectionHref(niceClass: NiceClass) {
  return `/collection?class=${niceClass}#collection-products`;
}

export function categoryCollectionHref(category: string) {
  return `/collection?category=${encodeURIComponent(category)}#collection-products`;
}

export function styleCollectionHref(style: string) {
  return `/collection?style=${encodeURIComponent(style)}#collection-products`;
}

export function spaceCollectionHref(space: string) {
  return `/collection?space=${encodeURIComponent(space)}#collection-products`;
}

export function categoryMatchValues(category: string): readonly string[] {
  return (
    categoryPills.find((pill) => pill.label === category)?.matches ?? [category]
  );
}
