import Link from "next/link";
import { formatPrice, products } from "@/data/products";

const categories = [
  {
    number: "01",
    name: "Kitchen & Dining",
    description: "Thoughtful essentials for everyday living.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
    productSlug: "everyday-stoneware-set",
  },
  {
    number: "02",
    name: "Home & Living",
    description: "Bring elegance into your everyday spaces.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    productSlug: "soft-weave-cushion-cover",
  },
  {
    number: "03",
    name: "Personal Care",
    description: "Simple essentials for daily self-care.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    productSlug: "daily-care-ritual-set",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#20251f]">
      <section
        id="home"
        className="relative flex min-h-[540px] scroll-mt-24 items-center overflow-hidden bg-[#ded8cc] sm:min-h-[640px] lg:min-h-[680px]"
      >
        <div
          role="img"
          aria-label="Warm, considered living room interior"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,24,20,.78), rgba(20,24,20,.12)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90')",
          }}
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
                EXPLORE OUR WORLD
              </p>
              <h2 className="mt-3 text-3xl font-light sm:text-4xl">
                Shop by Category
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#77766f]">
              Discover essentials made to complement your lifestyle.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                href={`/products/${category.productSlug}`}
                key={category.number}
                aria-label={`Explore ${category.name}`}
                className="group rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1804c]"
              >
                <div className="relative h-[310px] overflow-hidden bg-[#d8d2c5] sm:h-[350px]">
                  <div
                    role="img"
                    aria-label={`${category.name} collection`}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${category.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <span className="absolute left-5 top-5 text-xs tracking-widest text-white">
                    {category.number}
                  </span>
                  <div className="absolute bottom-7 left-6 text-white">
                    <h3 className="text-2xl font-medium">{category.name}</h3>
                    <p className="mt-2 text-xs text-white/85">
                      {category.description}
                    </p>
                    <p className="mt-5 text-[10px] tracking-[2px]">
                      EXPLORE <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </div>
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
            THE PREVIEW COLLECTION
          </p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">
            The ABVORA Collection
          </h2>
          <p className="mt-4 text-sm text-[#77766f]">
            Sample products and prices for storefront preview only.
          </p>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.slug} className="group">
              <Link
                href={`/products/${product.slug}`}
                aria-label={`View ${product.name}`}
                className="relative block h-[320px] overflow-hidden bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1804c] sm:h-[360px]"
              >
                <div
                  role="img"
                  aria-label={product.name}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                <span className="absolute left-4 top-4 bg-[#f8f6f1] px-3 py-2 text-[9px] tracking-widest">
                  SAMPLE
                </span>
              </Link>
              <div className="flex items-start justify-between gap-3 py-5">
                <div>
                  <p className="text-[9px] tracking-[2px] text-[#a1804c]">
                    {product.categoryLabel}
                  </p>
                  <h3 className="mt-2 text-lg font-medium">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#a1804c]"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-[#77766f]">
                    {formatPrice(product.price)} · sample INR price
                  </p>
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="shrink-0 border-b border-[#a1804c] pb-1 text-[9px] font-medium tracking-[1px] transition-colors hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:text-[10px]"
                >
                  VIEW DETAILS
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[#77766f]">
          Prices and product specifications are illustrative, not offers for
          sale.
        </p>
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
