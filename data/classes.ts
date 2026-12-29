export type NiceClass = 18 | 20 | 21 | 25 | 35;

export type ClassSubCategory = {
  title: string;
  category: string;
  image: string;
};

export type ClassItemGroup = {
  title: string;
  items: readonly ClassSubCategory[];
};

export type NiceClassGroup = {
  niceClass: NiceClass;
  name: string;
  department: string;
  description: string;
  image: string;
  groups: readonly ClassItemGroup[];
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
    groups: [
      {
        title: "Clothes",
        items: [
          { title: "Men's Clothing", category: "Men's Clothing", image: categoryImage("class-25-apparel") },
          { title: "Women's Clothing", category: "Women's Clothing", image: categoryImage("class-25-apparel") },
          { title: "Kids Wear", category: "Kids Wear", image: categoryImage("class-25-apparel") },
        ],
      },
      {
        title: "Shoes",
        items: [
          { title: "Men's Shoes", category: "Men's Shoes", image: categoryImage("class-25-apparel") },
          { title: "Women's Shoes", category: "Women's Shoes", image: categoryImage("class-25-apparel") },
          { title: "Kids Shoes", category: "Kids Shoes", image: categoryImage("class-25-apparel") },
        ],
      },
      {
        title: "Headwear & Everyday Basics",
        items: [
          { title: "Caps & Hats", category: "Caps & Hats", image: categoryImage("class-25-apparel") },
          { title: "Everyday Essentials", category: "Everyday Essentials", image: categoryImage("class-25-apparel") },
        ],
      },
    ],
  },
  {
    niceClass: 18,
    name: "Bags & Everyday Carry",
    department: "Bags & Carry",
    description: "Useful carry pieces for commutes, trips, and daily plans.",
    image: categoryImage("class-18-bags"),
    groups: [
      {
        title: "Bags & Travel",
        items: [
          { title: "Tote Bags", category: "Tote Bags", image: categoryImage("class-18-bags") },
          { title: "Backpacks", category: "Backpacks", image: categoryImage("class-18-bags") },
          { title: "Travel Pouches", category: "Travel Pouches", image: categoryImage("class-18-bags") },
        ],
      },
      {
        title: "Everyday Carry",
        items: [
          { title: "Wallets & Organizers", category: "Wallets & Organizers", image: categoryImage("class-18-bags") },
        ],
      },
    ],
  },
  {
    niceClass: 20,
    name: "Home Decor & Furniture",
    department: "Home Decor",
    description: "Considered accents for living spaces and entryways.",
    image: categoryImage("class-20-decor"),
    groups: [
      {
        title: "Wall & Entryway",
        items: [
          { title: "Wall Decor & Key Holders", category: "Wall Decor & Key Holders", image: categoryImage("class-20-decor") },
          { title: "Mirrors", category: "Mirrors", image: categoryImage("class-20-decor") },
          { title: "Photo Frames", category: "Photo Frames", image: categoryImage("class-20-decor") },
        ],
      },
      {
        title: "Furnishings & Furniture",
        items: [
          { title: "Cushions & Covers", category: "Cushions & Covers", image: categoryImage("class-20-decor") },
          { title: "Accent Furniture", category: "Accent Furniture", image: categoryImage("class-20-decor") },
        ],
      },
    ],
  },
  {
    niceClass: 21,
    name: "Kitchen, Dining & Bath",
    department: "Kitchen & Bath",
    description: "Everyday pieces for serving, storing, and refreshing.",
    image: categoryImage("class-21-kitchen"),
    groups: [
      {
        title: "Kitchen & Dining",
        items: [
          { title: "Mugs & Drinkware", category: "Mugs & Drinkware", image: categoryImage("class-21-kitchen") },
          { title: "Airtight Jars & Storage", category: "Airtight Jars & Storage", image: categoryImage("class-21-kitchen") },
          { title: "Trays & Platters", category: "Trays & Platters", image: categoryImage("class-21-kitchen") },
        ],
      },
      {
        title: "Bath & Greenery",
        items: [
          { title: "Vases & Planters", category: "Vases & Planters", image: categoryImage("class-21-kitchen") },
          { title: "Bath Accessories & Organisers", category: "Bath Accessories & Organisers", image: categoryImage("class-21-kitchen") },
        ],
      },
    ],
  },
  {
    niceClass: 35,
    name: "ABVORA Curated Store & Gifting",
    department: "Curated Gifting",
    description: "Thoughtful collections for personal and group gifting.",
    image: categoryImage("class-35-gifting"),
    groups: [
      {
        title: "Gift Collections",
        items: [
          { title: "Gift Sets", category: "Gift Sets", image: categoryImage("class-35-gifting") },
          { title: "Festive Hampers", category: "Festive Hampers", image: categoryImage("class-35-gifting") },
          { title: "Curated Collections", category: "Curated Collections", image: categoryImage("class-35-gifting") },
        ],
      },
      {
        title: "Group Gifting",
        items: [
          { title: "Bulk & Corporate Gifting", category: "Bulk & Corporate Gifting", image: categoryImage("class-35-gifting") },
        ],
      },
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
    matches: ["Polo T-Shirts", "Men's Clothing"],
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
  return `/class/${niceClass}`;
}

export function classCategoryCollectionHref(
  niceClass: NiceClass,
  category: string,
) {
  return `/collection?class=${niceClass}&category=${encodeURIComponent(category)}#collection-products`;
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

export function classSubCategories(group: NiceClassGroup) {
  return group.groups.flatMap((itemGroup) => itemGroup.items);
}
