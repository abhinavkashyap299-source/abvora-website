"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useWishlist } from "@/components/wishlist-provider";
import { AccountIcon, HeartIcon, SearchIcon } from "@/components/store-icons";
import { CartIndicator } from "@/components/cart-indicator";
import { catalogProducts } from "@/data/products";
import {
  categoryCollectionHref,
  categoryPills,
  classCollectionHref,
  classSubCategories,
  niceClassGroups,
} from "@/data/classes";

export function HeaderActions() {
  const { slugs } = useWishlist();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return catalogProducts;
    }

    return catalogProducts.filter((product) => {
      const classGroup = niceClassGroups.find(
        (group) => group.niceClass === product.niceClass,
      );
      const searchableText = [
        product.name,
        product.category,
        product.department,
        product.subCategory,
        product.color,
        product.material,
        product.subType,
        ...(Array.isArray(product.space) ? product.space : [product.space]),
        classGroup?.name,
        ...(classGroup
          ? classSubCategories(classGroup).map((item) => item.title)
          : []),
        ...product.variants.map((variant) => variant.sku),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [query]);
  const classResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return [];
    }

    return niceClassGroups.filter((group) =>
      [
        `class ${group.niceClass}`,
        group.name,
        group.department,
        ...classSubCategories(group).map((item) => item.title),
      ].some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [query]);
  const categoryResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return [];
    }

    return categoryPills.filter((category) =>
      [category.label, ...category.matches].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query]);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    inputRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
  }

  return (
    <>
      <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search products"
          className="inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:size-10"
        >
          <SearchIcon className="size-5" />
        </button>
        <Link
          href="/wishlist"
          aria-label={`Wishlist, ${slugs.length} ${slugs.length === 1 ? "item" : "items"}`}
          className="relative inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:size-10"
        >
          <HeartIcon className="size-5" />
          {slugs.length > 0 && (
            <span className="absolute right-0 top-0 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#ad8950] px-1 text-[9px] font-semibold text-white">
              {slugs.length}
            </span>
          )}
        </Link>
        <CartIndicator />
        <span
          role="img"
          aria-label="Account, coming soon"
          title="Account coming soon"
          className="inline-flex size-8 items-center justify-center text-[#77766f] sm:size-10"
        >
          <AccountIcon className="size-5" />
        </span>
      </div>

      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-[#20251f]/55 p-3 sm:p-8">
          <button
            type="button"
            aria-label="Dismiss search overlay"
            onClick={closeSearch}
            className="absolute inset-0 size-full cursor-default"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-search-title"
            className="relative mx-auto mt-12 max-h-[calc(100vh-6rem)] w-full max-w-2xl overflow-y-auto bg-[#f8f6f1] p-5 shadow-2xl sm:mt-20 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="product-search-title"
                className="text-xl font-light sm:text-2xl"
              >
                Search ABVORA
              </h2>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex size-10 items-center justify-center text-xl text-[#77766f] hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-[#a1804c]"
              >
                ×
              </button>
            </div>
            <label className="mt-6 block">
              <span className="sr-only">Search products</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search Wall Decor, Key Holders, Lamps, Polo T-Shirts"
                className="min-h-12 w-full border-b border-[#a1804c] bg-transparent px-1 text-sm outline-none placeholder:text-[#8b8981]"
              />
            </label>
            <p className="mt-5 text-[10px] uppercase tracking-[1.5px] text-[#77766f]">
              {query.trim()
                ? `${results.length + classResults.length + categoryResults.length} results`
                : "Explore products and classes"}
            </p>
            {query.trim() && (classResults.length > 0 || categoryResults.length > 0) && (
              <div className="mt-4">
                <p className="text-[9px] font-medium uppercase tracking-[1.2px] text-[#77766f]">
                  Classes &amp; categories
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {classResults.map((group) => (
                    <Link
                      key={group.niceClass}
                      href={classCollectionHref(group.niceClass)}
                      onClick={closeSearch}
                      className="border border-[#dedbd2] px-3 py-2 text-xs hover:border-[#a1804c]"
                    >
                      Class {group.niceClass} · {group.name}
                    </Link>
                  ))}
                  {categoryResults.map((category) => (
                    <Link
                      key={category.label}
                      href={categoryCollectionHref(category.label)}
                      onClick={closeSearch}
                      className="border border-[#dedbd2] px-3 py-2 text-xs hover:border-[#a1804c]"
                    >
                      {category.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {results.length > 0 && (
              <p className="mt-5 text-[9px] font-medium uppercase tracking-[1.2px] text-[#77766f]">
                Products
              </p>
            )}
            <div className="mt-3 divide-y divide-[#dedbd2]">
              {results.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-4 py-4 hover:text-[#a1804c]"
                >
                  <span className="relative size-16 shrink-0 overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      unoptimized
                      loading="eager"
                      sizes="64px"
                      className="object-contain"
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-medium">
                      {product.name}
                    </span>
                    <span className="mt-1 block text-xs text-[#77766f]">
                      {product.category} · {product.color}
                    </span>
                  </span>
                </Link>
              ))}
              {results.length === 0 &&
                classResults.length === 0 &&
                categoryResults.length === 0 && (
                <p className="py-8 text-sm text-[#77766f]">
                  No ABVORA products or categories match that search.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
