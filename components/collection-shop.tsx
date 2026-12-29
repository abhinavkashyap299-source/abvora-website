"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { catalogProducts, formatPrice } from "@/data/products";

type SortOption =
  | "new-arrivals"
  | "recommended"
  | "price-high"
  | "price-low"
  | "discount";

type Filters = {
  category: string;
  gender: string;
  price: string;
  size: string;
  color: string;
  sleeve: string;
  fabric: string;
  occasion: string;
  fit: string;
};

type SelectFilterProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

const EMPTY_FILTERS: Filters = {
  category: "",
  gender: "",
  price: "",
  size: "",
  color: "",
  sleeve: "",
  fabric: "",
  occasion: "",
  fit: "",
};

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "new-arrivals", label: "New Arrivals" },
  { value: "recommended", label: "Recommended" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "discount", label: "On Discount" },
];

const priceOptions = [
  { value: "under-500", label: `Under ${formatPrice(500)}` },
  { value: "500-1000", label: `${formatPrice(500)} – ${formatPrice(1_000)}` },
  { value: "1000-1500", label: `${formatPrice(1_000)} – ${formatPrice(1_500)}` },
  { value: "over-1500", label: `Over ${formatPrice(1_500)}` },
];

function uniqueValues(values: readonly (string | readonly string[] | undefined)[]) {
  return [
    ...new Set(
      values.flatMap((value) =>
        typeof value === "string" ? [value] : value ?? [],
      ),
    ),
  ].sort((first, second) => first.localeCompare(second));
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
          <option value={option} key={option}>
            {option}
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
  const options = {
    category: uniqueValues(catalogProducts.map((product) => product.category)),
    gender: uniqueValues(catalogProducts.map((product) => product.gender)),
    size: uniqueValues(catalogProducts.flatMap((product) => product.sizes)),
    color: uniqueValues(catalogProducts.map((product) => product.color)),
    sleeve: uniqueValues(catalogProducts.map((product) => product.sleeve)),
    fabric: uniqueValues(catalogProducts.map((product) => product.fabric)),
    occasion: uniqueValues(catalogProducts.map((product) => product.occasion)),
    fit: uniqueValues(catalogProducts.map((product) => product.fit)),
  };
  if (catalogProducts.some((product) => !product.fit)) {
    options.fit.push("Not specified");
  }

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
          label="Category"
          value={filters.category}
          options={options.category}
          onChange={(value) => onChange("category", value)}
        />
        <SelectFilter
          label="Gender"
          value={filters.gender}
          options={options.gender}
          onChange={(value) => onChange("gender", value)}
        />
        <label className="block border-b border-[#dedbd2] py-3">
          <span className="mb-2 block text-[10px] font-medium uppercase tracking-[1.4px]">
            Price
          </span>
          <select
            value={filters.price}
            onChange={(event) => onChange("price", event.target.value)}
            className="min-h-10 w-full bg-transparent pr-2 text-sm text-[#5f5e56] outline-none focus-visible:ring-1 focus-visible:ring-[#a1804c]"
          >
            <option value="">All prices</option>
            {priceOptions.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <SelectFilter
          label="Size"
          value={filters.size}
          options={options.size}
          onChange={(value) => onChange("size", value)}
        />
        <SelectFilter
          label="Colour"
          value={filters.color}
          options={options.color}
          onChange={(value) => onChange("color", value)}
        />
        <SelectFilter
          label="Sleeve"
          value={filters.sleeve}
          options={options.sleeve}
          onChange={(value) => onChange("sleeve", value)}
        />
        <SelectFilter
          label="Fabric"
          value={filters.fabric}
          options={options.fabric}
          onChange={(value) => onChange("fabric", value)}
        />
        <SelectFilter
          label="Occasion"
          value={filters.occasion}
          options={options.occasion}
          onChange={(value) => onChange("occasion", value)}
        />
        <SelectFilter
          label="Fit"
          value={filters.fit}
          options={options.fit}
          onChange={(value) => onChange("fit", value)}
        />
      </div>
    </div>
  );
}

export function CollectionShop() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [readMore, setReadMore] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = catalogProducts.filter((product) => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.gender && product.gender !== filters.gender) return false;
      if (filters.size && !product.sizes.includes(filters.size)) return false;
      if (filters.color && product.color !== filters.color) return false;
      if (filters.sleeve && product.sleeve !== filters.sleeve) return false;
      if (filters.fabric && product.fabric !== filters.fabric) return false;
      if (filters.occasion && !product.occasion?.includes(filters.occasion)) {
        return false;
      }
      if (filters.fit === "Not specified" && product.fit) return false;
      if (
        filters.fit &&
        filters.fit !== "Not specified" &&
        product.fit !== filters.fit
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

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-[10px] tracking-[3px] text-[#a1804c]">
            THE ABVORA EDIT
          </p>
          <h1 className="mt-3 text-3xl font-light leading-tight sm:text-4xl">
            ABVORA Men&apos;s Collection — Everyday Comfort, Clean Style
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#77766f]">
            Explore ABVORA&apos;s edit of men&apos;s apparel, starting with a
            maroon cotton polo for comfortable everyday wear. Clean details and
            an easy colour keep the focus on considered style.
          </p>
          {readMore && (
            <p className="mt-3 text-sm leading-6 text-[#77766f]">
              Choose from sizes M, L, and XL. Product details include the
              colour, fabric, and size-specific SKU.
            </p>
          )}
          <button
            type="button"
            aria-expanded={readMore}
            onClick={() => setReadMore((expanded) => !expanded)}
            className="mt-2 text-xs font-medium text-[#a1804c] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#a1804c]"
          >
            Read {readMore ? "less" : "more"}
          </button>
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

        <div id="collection-products" className="min-w-0">
          <div className="border-y border-[#dedbd2] py-4">
            <p className="text-xs text-[#77766f]">
              Showing {visibleProducts.length} of {catalogProducts.length}{" "}
              {catalogProducts.length === 1 ? "style" : "styles"}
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
          ) : (
            <div className="border-b border-[#dedbd2] py-16 text-center">
              <p className="text-lg">No styles match these filters.</p>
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
