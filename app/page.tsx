import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import {
  categoryCollectionHref,
  categoryPills,
  classCollectionHref,
  classSubCategories,
  designStyles,
  niceClassGroups,
  spaceCollectionHref,
  spaceCollections,
  styleCollectionHref,
} from "@/data/classes";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#20251f]">
      <section
        id="home"
        className="relative flex min-h-[540px] scroll-mt-24 items-center overflow-hidden bg-[#e6e1d7] sm:min-h-[640px] lg:min-h-[680px]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#e6e1d7]"
        />
        <Image
          src={products[0].image}
          alt="Model wearing the ABVORA maroon cotton polo"
          fill
          unoptimized
          loading="eager"
          sizes="100vw"
          className="object-contain object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#20251f]/85 via-[#20251f]/60 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 text-white sm:px-12">
          <p className="mb-5 text-[10px] tracking-[3px] text-[#e2c18a] sm:mb-6 sm:text-xs sm:tracking-[4px]">
            THE ART OF EVERYDAY LIVING
          </p>
          <h1 className="max-w-3xl text-4xl font-light leading-[1.12] tracking-wide sm:text-6xl lg:text-7xl">
            Make Every Day
            <br />
            <span className="font-semibold">Feel Exceptional.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/85 sm:mt-7">
            Discover thoughtfully selected essentials designed to bring
            simplicity, style and elegance into everyday Indian living.
          </p>
          <Link
            href="#categories"
            className="mt-8 inline-flex min-h-12 items-center bg-[#d4b47b] px-7 py-3 text-[10px] font-semibold tracking-[1.7px] text-[#20251f] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-10 sm:px-8 sm:text-[11px] sm:tracking-[2px]"
          >
            DISCOVER ABVORA <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
        <div className="absolute bottom-5 right-5 text-right text-[8px] tracking-[2px] text-white/75 sm:bottom-7 sm:right-8 sm:text-[10px] sm:tracking-[3px]">
          QUALITY · STYLE · EVERYDAY
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-24 lg:py-28">
        <p className="text-[10px] tracking-[4px] text-[#a1804c]">
          WELCOME TO ABVORA
        </p>
        <h2 className="mt-5 text-3xl font-light leading-snug sm:text-5xl">
          Everyday essentials.
          <br />
          <span className="font-semibold">Extraordinary experiences.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#77766f]">
          We believe the little things make a big difference. ABVORA brings
          together modern aesthetics and practical everyday living.
        </p>
      </section>

      <section
        id="categories"
        className="scroll-mt-24 bg-[#eeece5] px-5 py-16 sm:px-10 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
            <div>
              <p className="text-[10px] tracking-[4px] text-[#a1804c]">
                SHOP BY CLASS / DEPARTMENT
              </p>
              <h2 className="mt-3 text-3xl font-light sm:text-4xl">
                Five ways to explore ABVORA
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#77766f]">
              Explore everyday apparel, carry pieces, home accents, kitchen
              essentials, and curated gifting.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
            {niceClassGroups.map((group) => (
              <Link
                href={classCollectionHref(group.niceClass)}
                key={group.niceClass}
                className="group overflow-hidden border border-[#dedbd2] bg-[#f8f6f1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1804c]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f8f6f1]">
                  <Image
                    src={group.image}
                    alt={`${group.name} category illustration`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1.5 text-[9px] font-medium tracking-[1px]">
                    CLASS {group.niceClass}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-medium">{group.name}</h3>
                  <p className="mt-2 min-h-10 text-xs leading-5 text-[#77766f]">
                    {group.description}
                  </p>
                  <p className="mt-3 text-[10px] leading-5 text-[#5f5e56]">
                    {classSubCategories(group)
                      .map((item) => item.title)
                      .join(" · ")}
                  </p>
                  <p className="mt-4 text-[9px] font-semibold tracking-[1.5px] text-[#a1804c]">
                    EXPLORE CLASS <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1] px-5 py-14 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[3px] text-[#a1804c]">
                FIND YOUR EVERYDAY EDIT
              </p>
              <h2 className="mt-2 text-2xl font-light sm:text-3xl">
                Explore Categories
              </h2>
            </div>
            <Link
              href="/collection#collection-products"
              className="text-[10px] font-medium uppercase tracking-[1.2px] text-[#a1804c] underline underline-offset-4"
            >
              All Collection
            </Link>
          </div>
          <div className="mt-6 flex gap-4 overflow-x-auto pb-3">
            {categoryPills.map((category) => (
              <Link
                key={category.label}
                href={categoryCollectionHref(category.label)}
                className="group w-36 shrink-0 border border-[#dedbd2] bg-white p-3 transition-colors hover:border-[#a1804c] sm:w-40"
              >
                <div className="relative aspect-square bg-[#f8f6f1]">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="160px"
                    className="object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs font-medium leading-5">
                  {category.label}
                </p>
                {"niceClass" in category && category.niceClass && (
                  <p className="mt-1 text-[9px] tracking-[1px] text-[#77766f]">
                    CLASS {category.niceClass}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="products"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-24"
      >
        <div className="mb-10 text-center sm:mb-12">
          <p className="text-[10px] tracking-[4px] text-[#a1804c]">
            FEATURED LIVE COLLECTION
          </p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">
            Available ABVORA Essentials
          </h2>
          <p className="mt-4 text-sm text-[#77766f]">
            Explore the products currently listed in the ABVORA catalog.
          </p>
        </div>
        <div
          className={`grid justify-items-center gap-7 ${
            products.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-[#eeece5] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[3px] text-[#a1804c]">
            AROUND YOUR HOME &amp; DAY
          </p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">
            Shop by Space
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {spaceCollections.map((space) => (
              <Link
                key={space.space}
                href={spaceCollectionHref(space.space)}
                className="group relative flex min-h-40 items-end overflow-hidden bg-[#f8f6f1] p-5"
              >
                <Image
                  src={space.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="relative z-10 bg-[#f8f6f1]/90 px-3 py-2 text-sm font-medium">
                  {space.label}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 border-t border-[#dedbd2] pt-7">
            <h3 className="text-[10px] font-medium uppercase tracking-[1.5px]">
              Design Style
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {designStyles.map((style) => (
                <Link
                  key={style}
                  href={styleCollectionHref(style)}
                  className="border border-[#c9c4b8] bg-[#f8f6f1] px-4 py-2 text-xs transition-colors hover:border-[#a1804c] hover:text-[#8b6c3e]"
                >
                  {style}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 bg-[#20251f] px-6 py-20 text-center text-white sm:py-24"
      >
        <p className="text-[10px] tracking-[4px] text-[#d4b47b]">
          THE ABVORA PHILOSOPHY
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-light leading-snug sm:text-5xl">
          Thoughtful choices.
          <br />
          Timeless everyday living.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70">
          Our vision is to make quality and thoughtful design a part of
          everyday homes. We are building a brand around products that
          combine utility, simplicity and style.
        </p>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 px-6 py-16 text-center sm:py-20"
      >
        <p className="text-[10px] tracking-[4px] text-[#a1804c]">
          STAY CONNECTED
        </p>
        <h2 className="mt-4 text-3xl font-light sm:text-4xl">
          Be a part of the ABVORA journey.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77766f]">
          We are preparing our launch. Official contact details will be shared
          here once confirmed.
        </p>
        <p className="mt-6 text-[10px] tracking-[2px] text-[#a1804c]">
          CONTACT DETAILS COMING SOON
        </p>
      </section>
    </main>
  );
}
