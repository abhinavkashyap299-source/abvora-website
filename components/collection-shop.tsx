"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import {
  catalogProducts,
  formatPrice,
  type CatalogProduct,
} from "@/data/products";
import {
  categoryMatchValues,
  categoryPills,
  classSubCategories,
  designStyles,
  niceClassGroups,
} from "@/data/classes";

type SortOption =
  | "new-arrivals"
  | "recommended"
  | "price-high"
  | "price-low"
  | "discount";

type Filters = {
  niceClass: string;
  category: string;
  price: string;
  size: string;
  color: string;
  material: string;
  space: string;
  style: string;
  availability: string;
};

type FilterOption = {
  value: string;
  label: string;
};

type SelectFilterProps = {
  label: string;
  value: string;
  options: readonly FilterOption[];
  onChange: (value: string) => void;
};

const EMPTY_FILTERS: Filters = {
  niceClass: "",
  category: "",
  price: "",
  size: "",
  color: "",
  material: "",
  space: "",
  style: "",
  availability: "",
};

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "new-arrivals", label: "New Arrivals" },
  { value: "recommended", label: "Recommended" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "discount", label: "On Discount" },
];

const priceOptions: FilterOption[] = [
  { value: "under-500", label: `Under ${formatPrice(500)}` },
  { value: "500-1000", label: `${formatPrice(500)} – ${formatPrice(1_000)}` },
  { value: "1000-1500", label: `${formatPrice(1_000)} – ${formatPrice(1_500)}` },
  { value: "over-1500", label: `Over ${formatPrice(1_500)}` },
];

const availabilityOptions: FilterOption[] = [
  { value: "available", label: "Available" },
  { value: "coming-soon", label: "Coming Soon" },
];

function uniqueOptions(values: readonly (string | undefined)[]): FilterOption[] {
  return [...new Set(values.filter((value): value is string => Boolean(value)))]
    .sort((first, second) => first.localeCompare(second))
    .map((value) => ({ value, label: value }));
}

function matchesCategory(product: CatalogProduct, category: string) {
  if (!category) {
    return true;
  }

  const categoryValues = categoryMatchValues(category);
  return categoryValues.some(
    (value) => product.subCategory === value || product.category === value,
  );
}

function SelectFilter({
  label,
  value,
  options,
  onChange,
}: SelectFilterProps) {
  return (
    <label className="block border-b border-[#dedbd2] py-3">
      <span className="mb-2 block text-[10px] font-medium uppercase tracking-[1.4px]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-10 w-full bg-transparent pr-2 text-sm text-[#5f5e56] outline-none focus-visible:ring-1 focus-visible:ring-[#a1804c]"
      >
        <option value="">All {label.toLowerCase()}</option>
        {options.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function FiltersPanel({
  filters,
  onChange,
  onReset,
  onClose,
}: {
  filters: Filters;
  onChange: (key: keyof Filters, value: string) => void;
  onReset: () => void;
  onClose?: () => void;
}) {
  const classOptions = niceClassGroups.map((group) => ({
    value: String(group.niceClass),
    label: `Class ${group.niceClass} · ${group.name}`,
  }));
  const categoryOptions = uniqueOptions([
    ...niceClassGroups.flatMap((group) =>
      classSubCategories(group).map((item) => item.title),
    ),
    ...categoryPills.map((category) => category.label),
  ]);
  const materialOptions = uniqueOptions(
    catalogProducts.map((product) => product.material ?? product.fabric),
  );
  const spaceOptions = uniqueOptions(
    catalogProducts.flatMap((product) =>
      typeof product.space === "string" ? [product.space] : product.space ?? [],
    ),
  );
  const styleOptions = uniqueOptions([
    ...designStyles,
    ...catalogProducts.map((product) => product.designStyle),
  ]);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">Filters</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="text-[10px] uppercase tracking-[1px] text-[#77766f] underline underline-offset-4 hover:text-[#20251f]"
          >
            Clear all
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="inline-flex size-9 items-center justify-center text-xl text-[#77766f] hover:text-[#20251f]"
            >
              ×
            </button>
          )}
        </div>
      </div>
      <div className="mt-2">
        <SelectFilter
          label="Class / Department"
          value={filters.niceClass}
          options={classOptions}
          onChange={(value) => onChange("niceClass", value)}
        />
        <SelectFilter
          label="Sub-Category"
          value={filters.category}
          options={categoryOptions}
          onChange={(value) => onChange("category", value)}
        />
        <SelectFilter
          label="Price"
          value={filters.price}
          options={priceOptions}
          onChange={(value) => onChange("price", value)}
        />
        <SelectFilter
          label="Size"
          value={filters.size}
          options={uniqueOptions(
            catalogProducts.flatMap((product) => product.sizes),
          )}
          onChange={(value) => onChange("size", value)}
        />
        <SelectFilter
          label="Colour"
          value={filters.color}
          options={uniqueOptions(catalogProducts.map((product) => product.color))}
          onChange={(value) => onChange("color", value)}
        />
        <SelectFilter
          label="Material"
          value={filters.material}
          options={materialOptions}
          onChange={(value) => onChange("material", value)}
        />
        <SelectFilter
          label="Space"
          value={filters.space}
          options={spaceOptions}
          onChange={(value) => onChange("space", value)}
        />
        <SelectFilter
          label="Style"
          value={filters.style}
          options={styleOptions}
          onChange={(value) => onChange("style", value)}
        />
        <SelectFilter
          label="Availability"
          value={filters.availability}
          options={availabilityOptions}
          onChange={(value) => onChange("availability", value)}
        />
      </div>
    </div>
  );
}

function CollectionResults({
  initialFilters,
}: {
  initialFilters: Filters;
}) {
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryScopedProducts = useMemo(
    () =>
      catalogProducts.filter(
        (product) =>
          (!filters.niceClass ||
            String(product.niceClass) === filters.niceClass) &&
          matchesCategory(product, filters.category),
      ),
    [filters.category, filters.niceClass],
  );

  const visibleProducts = useMemo(() => {
    const filtered = catalogProducts.filter((product) => {
      if (
        filters.niceClass &&
        String(product.niceClass) !== filters.niceClass
      ) {
        return false;
      }
      if (!matchesCategory(product, filters.category)) return false;
      if (filters.size && !product.sizes.includes(filters.size)) return false;
      if (filters.color && product.color !== filters.color) return false;
      if (
        filters.material &&
        (product.material ?? product.fabric) !== filters.material
      ) {
        return false;
      }
      if (
        filters.space &&
        !(typeof product.space === "string"
          ? product.space === filters.space
          : product.space?.includes(filters.space))
      ) {
        return false;
      }
      if (filters.style && product.designStyle !== filters.style) return false;
      if (
        filters.availability &&
        product.availability !== filters.availability
      ) {
        return false;
      }
      if (filters.price === "under-500" && product.price >= 500) return false;
      if (
        filters.price === "500-1000" &&
        (product.price < 500 || product.price >= 1_000)
      ) {
        return false;
      }
      if (
        filters.price === "1000-1500" &&
        (product.price < 1_000 || product.price > 1_500)
      ) {
        return false;
      }
      if (filters.price === "over-1500" && product.price <= 1_500) return false;
      return true;
    });

    return filtered.sort((first, second) => {
      if (sortBy === "price-high") return second.price - first.price;
      if (sortBy === "price-low") return first.price - second.price;
      if (sortBy === "new-arrivals") {
        return Number(Boolean(second.newArrival)) - Number(Boolean(first.newArrival));
      }
      if (sortBy === "discount") {
        const firstDiscount =
          first.mrp > first.price
            ? (first.mrp - first.price) / first.mrp
            : 0;
        const secondDiscount =
          second.mrp > second.price
            ? (second.mrp - second.price) / second.mrp
            : 0;
        return secondDiscount - firstDiscount;
      }
      return (
        (first.recommendedRank ?? Number.MAX_SAFE_INTEGER) -
        (second.recommendedRank ?? Number.MAX_SAFE_INTEGER)
      );
    });
  }, [filters, sortBy]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  function changeFilter(key: keyof Filters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setFilters(EMPTY_FILTERS);
  }

  const categoryUnavailable =
    Boolean(filters.niceClass || filters.category) &&
    categoryScopedProducts.length === 0;

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-[10px] tracking-[3px] text-[#a1804c]">
            ABVORA CATALOG
          </p>
          <h1 className="mt-3 text-3xl font-light leading-tight sm:text-4xl">
            Explore the ABVORA Collection
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#77766f]">
            Discover original ABVORA essentials for your wardrobe, home, and
            everyday routines. The catalog grows as new products are added.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex min-h-10 items-center border border-[#dedbd2] px-4 text-[10px] font-medium uppercase tracking-[1px] lg:hidden"
        >
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
        <details open className="hidden border-r border-[#dedbd2] pr-6 lg:block">
          <summary className="cursor-pointer list-none text-sm font-medium">
            Filters
          </summary>
          <div className="mt-5">
            <FiltersPanel
              filters={filters}
              onChange={changeFilter}
              onReset={resetFilters}
            />
          </div>
        </details>

        <div id="collection-products" className="min-w-0 scroll-mt-36">
          <div className="border-y border-[#dedbd2] py-4">
            <p className="text-xs text-[#77766f]">
              Showing {visibleProducts.length} of {catalogProducts.length}{" "}
              {catalogProducts.length === 1 ? "product" : "products"}
            </p>
            <div className="mt-3">
              <p className="mb-2 text-[9px] font-medium uppercase tracking-[1.5px] text-[#77766f]">
                Sort by
              </p>
              <div
                role="group"
                aria-label="Sort products"
                className="flex gap-2 overflow-x-auto pb-1"
              >
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={sortBy === option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`min-h-9 shrink-0 border px-3 text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-[#a1804c] ${
                      sortBy === option.value
                        ? "border-[#20251f] bg-[#20251f] text-white"
                        : "border-[#dedbd2] hover:border-[#20251f]"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div
              className={`mt-6 grid justify-items-center gap-7 ${
                visibleProducts.length > 1
                  ? "md:grid-cols-2 xl:grid-cols-3"
                  : ""
              }`}
            >
              {visibleProducts.map((product, index) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  eager={index === 0}
                />
              ))}
            </div>
          ) : categoryUnavailable ? (
            <div className="border-b border-[#dedbd2] px-4 py-16 text-center">
              <h2 className="text-xl font-light">
                Catalog Expanding Soon — Explore Available ABVORA Essentials
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#77766f]">
                This department or sub-category does not have a live product
                listing yet. Explore the items currently available in the
                collection.
              </p>
              <Link
                href="/collection#collection-products"
                className="mt-6 inline-flex min-h-11 items-center bg-[#20251f] px-5 text-[10px] font-semibold uppercase tracking-[1.2px] text-white hover:bg-[#343b33]"
              >
                Explore Available ABVORA Essentials
              </Link>
            </div>
          ) : (
            <div className="border-b border-[#dedbd2] py-16 text-center">
              <p className="text-lg">No products match these filters.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-xs uppercase tracking-[1px] text-[#a1804c] underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            type="button"
            aria-label="Dismiss filters drawer"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 size-full bg-[#20251f]/55"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Collection filters"
            className="absolute inset-y-0 left-0 w-[min(22rem,88vw)] overflow-y-auto bg-[#f8f6f1] p-5 shadow-2xl"
          >
            <FiltersPanel
              filters={filters}
              onChange={changeFilter}
              onReset={resetFilters}
              onClose={() => setMobileFiltersOpen(false)}
            />
          </aside>
        </div>
      )}
    </section>
  );
}

export function CollectionShop() {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const initialFilters: Filters = {
    ...EMPTY_FILTERS,
    niceClass: searchParams.get("class") ?? "",
    category: searchParams.get("category") ?? "",
    space: searchParams.get("space") ?? "",
    style: searchParams.get("style") ?? "",
  };

  return <CollectionResults key={query} initialFilters={initialFilters} />;
}
