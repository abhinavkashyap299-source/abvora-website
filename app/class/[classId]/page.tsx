import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  classCategoryCollectionHref,
  niceClassGroups,
} from "@/data/classes";
import { catalogProducts } from "@/data/products";

type ClassPageProps = {
  params: Promise<{ classId: string }>;
};

function findClassGroup(classId: string) {
  return niceClassGroups.find(
    (group) => String(group.niceClass) === classId,
  );
}

export function generateStaticParams() {
  return ["18", "20", "21", "25", "35"].map((classId) => ({ classId }));
}

export async function generateMetadata({
  params,
}: ClassPageProps): Promise<Metadata> {
  const { classId } = await params;
  const group = findClassGroup(classId);

  if (!group) {
    return { title: "Class not found | ABVORA" };
  }

  return {
    title: `Class ${group.niceClass}: ${group.name} | ABVORA`,
    description: group.description,
  };
}

export default async function ClassPage({ params }: ClassPageProps) {
  const { classId } = await params;
  const group = findClassGroup(classId);

  if (!group) {
    notFound();
  }

  return (
    <main className="min-h-[65vh] bg-[#f8f6f1] px-5 py-10 text-[#20251f] sm:px-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#77766f]">
          <Link href="/" className="hover:text-[#a1804c]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            &gt;
          </span>
          <span aria-current="page">
            Class {group.niceClass}: {group.name}
          </span>
        </nav>

        <header className="max-w-3xl">
          <p className="text-[10px] tracking-[3px] text-[#a1804c]">
            CLASS {group.niceClass} · {group.department.toUpperCase()}
          </p>
          <h1 className="mt-3 text-3xl font-light leading-tight sm:text-5xl">
            {group.name}
          </h1>
          <p className="mt-4 text-sm leading-7 text-[#77766f]">
            {group.description} Explore the categories below to find products
            currently listed by ABVORA.
          </p>
        </header>

        <div className="mt-12 space-y-12">
          {group.groups.map((itemGroup) => (
            <section key={itemGroup.title}>
              <h2 className="border-b border-[#dedbd2] pb-3 text-2xl font-light sm:text-3xl">
                {itemGroup.title}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {itemGroup.items.map((item) => {
                  const itemCount = catalogProducts.filter(
                    (product) =>
                      product.niceClass === group.niceClass &&
                      (product.subCategory === item.category ||
                        product.category === item.category),
                  ).length;

                  return (
                    <Link
                      key={item.title}
                      href={classCategoryCollectionHref(
                        group.niceClass,
                        item.category,
                      )}
                      className="group flex min-h-32 items-center gap-4 border border-[#dedbd2] bg-white p-4 transition-colors hover:border-[#a1804c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:p-5"
                    >
                      <span className="relative size-20 shrink-0 overflow-hidden bg-[#f8f6f1] sm:size-24">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          unoptimized
                          sizes="96px"
                          className="object-contain"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-medium leading-6">
                          {item.title}
                        </span>
                        <span className="mt-2 inline-flex bg-[#eeece5] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[1px] text-[#5f5e56]">
                          {itemCount > 0
                            ? `${itemCount} ${itemCount === 1 ? "product" : "products"}`
                            : "Coming Soon"}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-lg text-[#a1804c] transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
