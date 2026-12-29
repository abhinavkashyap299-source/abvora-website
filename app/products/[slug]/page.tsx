import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import {
  formatPrice,
  getProductBySlug,
  products,
} from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found | ABVORA" };
  }

  return {
    title: `${product.name} | ABVORA`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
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

      <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
        <div className="relative min-h-[340px] overflow-hidden bg-[#f8f6f1] sm:min-h-[520px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-top"
          />
          <span className="absolute left-4 top-4 bg-[#f8f6f1] px-3 py-2 text-[9px] tracking-[1.5px]">
            {product.categoryLabel}
          </span>
        </div>

        <div className="flex flex-col justify-center py-2 lg:py-8">
          <p className="text-[10px] tracking-[2px] text-[#a1804c]">
            {product.categoryLabel}
          </p>
          <h1 className="mt-4 text-3xl font-light leading-tight sm:text-5xl">
            {product.name}
          </h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-lg font-medium">{formatPrice(product.price)}</span>
            <span className="text-sm text-[#77766f] line-through">
              {formatPrice(product.mrp)}
            </span>
            {discount > 0 && (
              <span className="text-xs font-medium text-[#a1804c]">
                {discount}% off
              </span>
            )}
          </div>
          <p className="mt-6 text-sm leading-7 text-[#77766f]">
            {product.description}
          </p>

          <div className="mt-7 border-y border-[#dedbd2] py-6">
            <h2 className="text-xs font-semibold tracking-[1.5px]">
              PRODUCT DETAILS
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#77766f]">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span aria-hidden="true" className="text-[#a1804c]">—</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <AddToCartButton slug={product.slug} sizes={product.sizes} />
        </div>
      </div>
    </main>
  );
}
