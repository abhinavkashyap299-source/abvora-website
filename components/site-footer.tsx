import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import {
  classCategoryCollectionHref,
  classCollectionHref,
  niceClassGroups,
} from "@/data/classes";

const linkClass =
  "block py-1 text-xs text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b47b]";

export function SiteFooter() {
  return (
    <footer className="bg-[#171b17] px-6 py-14 text-white sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-[1.5fr_repeat(5,minmax(0,1fr))_0.8fr_0.9fr] 2xl:gap-8">
        <div>
          <Link
            href="/"
            className="text-2xl font-semibold tracking-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4b47b]"
          >
            ABVORA<span className="text-[#d4b47b]">.</span>
          </Link>
          <p className="mt-3 text-xs text-white/55">
            A better perspective on everyday living.
          </p>
          <NewsletterSignup />
        </div>

        {niceClassGroups.map((group) => (
          <nav
            key={group.niceClass}
            aria-label={`Class ${group.niceClass} ${group.department}`}
          >
            <h2 className="text-[10px] font-medium uppercase tracking-[1.5px]">
              Class {group.niceClass}
            </h2>
            <ul className="mt-4 space-y-1">
              <li>
                <Link
                  href={classCollectionHref(group.niceClass)}
                  className={linkClass}
                >
                  {group.department}
                </Link>
              </li>
              {group.groups.map((itemGroup) => (
                <li key={itemGroup.title} className="pt-2">
                  <p className="text-[9px] uppercase tracking-[1px] text-white/40">
                    {itemGroup.title}
                  </p>
                  <ul className="mt-1">
                    {itemGroup.items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={classCategoryCollectionHref(
                            group.niceClass,
                            item.category,
                          )}
                          className={linkClass}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Get in touch">
          <h2 className="text-[10px] font-medium uppercase tracking-[1.5px]">
            Get in Touch
          </h2>
          <ul className="mt-4 space-y-1">
            <li>
              <Link href="/contact" className={linkClass}>
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/contact?subject=bulk-gifting" className={linkClass}>
                Bulk &amp; Gifting
              </Link>
            </li>
            <li>
              <Link href="/#about" className={linkClass}>
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/faq" className={linkClass}>
                FAQs
              </Link>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-2">
            <span
              role="img"
              aria-label="ABVORA social channel placeholder"
              title="Social channel coming soon"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 text-white/60"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="6" cy="12" r="2" />
                <circle cx="18" cy="6" r="2" />
                <circle cx="18" cy="18" r="2" />
                <path d="m8 11 8-4M8 13l8 4" />
              </svg>
            </span>
            <span
              role="img"
              aria-label="ABVORA updates channel placeholder"
              title="Updates channel coming soon"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 text-white/60"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M4 5.5h16v12H9l-5 3v-15Z" />
                <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" />
              </svg>
            </span>
          </div>
        </nav>

        <nav aria-label="Policies">
          <h2 className="text-[10px] font-medium uppercase tracking-[1.5px]">
            Policies
          </h2>
          <ul className="mt-4 space-y-1">
            <li>
              <Link href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className={linkClass}>
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className={linkClass}>
                Shipping Policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-5 text-xs text-white/50">
        © 2026 ABVORA | Abhinav Tureha Enterprises
      </div>
    </footer>
  );
}
