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
    title: `${product.name} | ABVORA Sample Store`,
    description: `${product.shortDescription} Sample listing for storefront preview only.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#77766f]">
        <Link href="/" className="hover:text-[#a1804c]">
          Home
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <Link href="/#products" className="hover:text-[#a1804c]">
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
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-top"
          />
          <span className="absolute left-4 top-4 bg-[#f8f6f1] px-3 py-2 text-[9px] tracking-[1.5px]">
            DEMO PRODUCT
          </span>
        </div>

        <div className="flex flex-col justify-center py-2 lg:py-8">
          <p className="text-[10px] tracking-[2px] text-[#a1804c]">
            {product.categoryLabel}
          </p>
          <h1 className="mt-4 text-3xl font-light leading-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg font-medium">
            {formatPrice(product.price)}{" "}
            <span className="text-xs font-normal text-[#77766f]">
              sample INR price
            </span>
          </p>
          <p className="mt-6 text-sm leading-7 text-[#77766f]">
            {product.description}
          </p>

          <div className="mt-7 border-y border-[#dedbd2] py-6">
            <h2 className="text-xs font-semibold tracking-[1.5px]">
              PRODUCT PREVIEW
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

          <AddToCartButton slug={product.slug} />
          <p className="mt-6 text-xs leading-5 text-[#77766f]">
            This sample listing is not an offer for sale. Final product
            information, price, availability and delivery terms are not yet
            confirmed.
          </p>
        </div>
      </div>
    </main>
  );
}
