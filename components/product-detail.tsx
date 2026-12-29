"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { HeartIcon } from "@/components/store-icons";
import { useWishlist } from "@/components/wishlist-provider";
import {
  catalogProducts,
  formatPrice,
  type CatalogProduct,
} from "@/data/products";

function ProductDetailIcon({ type }: { type: "dispatch" | "return" | "quality" }) {
  if (type === "dispatch") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="17.5" cy="18" r="1.5" />
      </svg>
    );
  }

  if (type === "return") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 14 4 9l5-5" />
        <path d="M4 9h10a6 6 0 0 1 0 12h-2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3 7 3v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function displaySpace(space: CatalogProduct["space"]): string | undefined {
  return typeof space === "string" ? space : space?.join(", ");
}

export function ProductDetail({ product }: { product: CatalogProduct }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const images = [...new Set([product.image, ...(product.images ?? [])])];
  const activeImage = images[Math.min(selectedImage, images.length - 1)];
  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const wishlisted = isWishlisted(product.slug);
  const otherProducts = catalogProducts.filter(
    (entry) => entry.slug !== product.slug,
  );
  const specifications = [
    { label: "Material", value: product.material ?? product.fabric },
    { label: "Color", value: product.color },
    { label: "Sub Type", value: product.subType },
    { label: "Space", value: displaySpace(product.space) },
    { label: "Care Instructions", value: product.careInstructions },
    { label: "Design Style", value: product.designStyle },
    { label: "Key Features", value: product.keyFeatures?.join(" · ") },
    { label: "Sets & Pieces", value: product.setsAndPieces },
  ].filter(
    (entry): entry is { label: string; value: string } =>
      Boolean(entry.value),
  );
  const sizeChartRows: NonNullable<CatalogProduct["dimensions"]> =
    product.dimensions?.length
      ? product.dimensions
      : product.sizes.length
        ? product.sizes.map((size) => ({ variant: size }))
        : [{ variant: "One size" }];
  const faqItems = [
    ...(product.faqs ?? []),
    {
      question: "When is an order dispatched?",
      answer:
        product.dispatchTimeline ??
        "Standard orders are expected to be dispatched within 2–3 working days after confirmation.",
    },
    {
      question: "When will the item be delivered?",
      answer:
        product.deliveryTimeline ??
        "Delivery estimates vary by destination and are confirmed before an order is accepted.",
    },
    {
      question: "What is the return window?",
      answer:
        "Contact ABVORA within 7 days of delivery to request a return. Eligibility and steps are explained in the Refund Policy.",
    },
  ];

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-10 text-[#20251f] sm:px-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#77766f]">
        <Link href="/" className="hover:text-[#a1804c]">
          Home
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <Link href="/collection" className="hover:text-[#a1804c]">
          Collection
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="relative min-h-[340px] overflow-hidden bg-[#f8f6f1] sm:min-h-[540px]">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
            <span className="absolute left-4 top-4 bg-white/90 px-3 py-2 text-[9px] tracking-[1.5px]">
              {product.categoryLabel}
            </span>
          </div>
          {images.length > 1 && (
            <div
              role="group"
              aria-label="Product images"
              className="mt-3 flex gap-3 overflow-x-auto"
            >
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`View ${product.name} image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative size-20 shrink-0 overflow-hidden border bg-[#f8f6f1] ${
                    selectedImage === index
                      ? "border-[#20251f]"
                      : "border-[#dedbd2]"
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    unoptimized
                    sizes="80px"
                    className="object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center py-2 lg:py-6">
          <p className="text-[10px] tracking-[2px] text-[#a1804c]">
            {product.categoryLabel}
            {(product.material ?? product.fabric) &&
              ` · ${product.material ?? product.fabric}`}
          </p>
          <h1 className="mt-4 text-3xl font-light leading-tight sm:text-5xl">
            {product.name}
          </h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span className="text-xl font-medium">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-[#77766f] line-through">
              {formatPrice(product.mrp)}
            </span>
            {discount > 0 && (
              <span className="bg-[#20251f] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white">
                {discount}% OFF
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-[#77766f]">
            Inclusive of all taxes
          </p>
          <p className="mt-6 text-sm leading-7 text-[#77766f]">
            {product.description}
          </p>

          <div className="mt-7 grid gap-3 border-y border-[#dedbd2] py-5 sm:grid-cols-3">
            <div className="flex gap-3">
              <span className="mt-0.5 text-[#a1804c]">
                <ProductDetailIcon type="dispatch" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide">
                  Dispatch &amp; delivery
                </p>
                <p className="mt-1 text-xs leading-5 text-[#77766f]">
                  {product.dispatchTimeline ?? "Standard dispatch in 2–3 working days"}
                  <br />
                  {product.deliveryTimeline ?? "Delivery estimate varies by destination"}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 text-[#a1804c]">
                <ProductDetailIcon type="return" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide">
                  Returns &amp; exchange
                </p>
                <Link
                  href="/refund-policy"
                  className="mt-1 inline-block text-xs leading-5 text-[#77766f] underline underline-offset-2 hover:text-[#20251f]"
                >
                  7-day return request window
                </Link>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 text-[#a1804c]">
                <ProductDetailIcon type="quality" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide">
                  Quality check
                </p>
                <p className="mt-1 text-xs leading-5 text-[#77766f]">
                  {product.qualityCheck ?? "Details are not provided for this item."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-[220px] flex-1">
              <AddToCartButton
                slug={product.slug}
                sizes={product.sizes}
              />
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              aria-pressed={wishlisted}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 border border-[#20251f] px-5 text-[10px] font-medium tracking-[1.3px] transition-colors hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
            >
              <HeartIcon className="size-4" filled={wishlisted} />
              {wishlisted ? "SAVED" : "WISHLIST"}
            </button>
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-[#dedbd2] pt-10">
        <h2 className="text-2xl font-light sm:text-3xl">
          Product Specifications
        </h2>
        {specifications.length > 0 ? (
          <dl className="mt-6 grid border-l border-t border-[#dedbd2] sm:grid-cols-2">
            {specifications.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[minmax(7rem,0.7fr)_1fr] gap-3 border-b border-r border-[#dedbd2] px-4 py-4 text-sm"
              >
                <dt className="text-[#77766f]">{label}</dt>
                <dd className="leading-6">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-sm text-[#77766f]">
            Product specifications will be added when available.
          </p>
        )}
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-light sm:text-3xl">About the Product</h2>
        <ul className="mt-5 space-y-3 text-sm leading-6 text-[#5f5e56]">
          {(product.aboutPoints?.length
            ? product.aboutPoints
            : [product.shortDescription]
          ).map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="text-[#a1804c]">—</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-light sm:text-3xl">
          Includes &amp; Size Chart
        </h2>
        <div className="mt-5 overflow-x-auto border border-[#dedbd2]">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead className="bg-[#eeece5]">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Variant / Size
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Includes
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Dimensions (inches / cm)
                </th>
              </tr>
            </thead>
            <tbody>
              {sizeChartRows.map((row) => {
                const measurements = [
                  row.inches ? `${row.inches} in` : undefined,
                  row.cm ? `${row.cm} cm` : undefined,
                ].filter(Boolean);

                return (
                  <tr key={row.variant} className="border-t border-[#dedbd2]">
                    <th scope="row" className="px-4 py-3 font-medium">
                      {row.variant}
                    </th>
                    <td className="px-4 py-3 text-[#5f5e56]">
                      {row.includes ?? product.setsAndPieces ?? "Not specified"}
                    </td>
                    <td className="px-4 py-3 text-[#5f5e56]">
                      {measurements.join(" / ") || "Not provided"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-light sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 divide-y divide-[#dedbd2] border-y border-[#dedbd2]">
          {faqItems.map((faq) => (
            <details key={faq.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="text-lg text-[#a1804c] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#77766f]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 border-y border-[#dedbd2] py-9">
        <h2 className="text-2xl font-light sm:text-3xl">Customer Reviews</h2>
        <p className="mt-3 text-sm text-[#77766f]">
          No reviews yet — Be the first to review
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-light sm:text-3xl">Explore More Products</h2>
        {otherProducts.length > 0 ? (
          <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((entry) => (
              <ProductCard key={entry.slug} product={entry} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#77766f]">
            More ABVORA products will appear here as the collection grows.
          </p>
        )}
      </section>
    </main>
  );
}
