import Link from "next/link";
import { CartIndicator } from "@/components/cart-indicator";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Categories", href: "/#categories" },
  { label: "Collection", href: "/#products" },
  { label: "Our story", href: "/#about" },
];

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-1 border-t border-[#dedbd2] px-5 py-3"
          : "hidden items-center gap-6 md:flex lg:gap-8"
      }
    >
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={
            mobile
              ? "rounded-sm py-2 text-xs font-medium uppercase tracking-[1.5px] hover:text-[#a1804c] focus-visible:outline-[#a1804c]"
              : "text-[10px] font-medium uppercase tracking-[1.5px] transition-colors hover:text-[#a1804c] focus-visible:outline-[#a1804c] lg:text-[11px] lg:tracking-[2px]"
          }
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/#contact"
        className={
          mobile
            ? "rounded-sm py-2 text-xs font-medium uppercase tracking-[1.5px] hover:text-[#a1804c] focus-visible:outline-[#a1804c]"
            : "text-[10px] font-medium uppercase tracking-[1.5px] transition-colors hover:text-[#a1804c] focus-visible:outline-[#a1804c] lg:text-[11px] lg:tracking-[2px]"
        }
      >
        Contact
      </Link>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="bg-[#20251f] px-4 py-2 text-center text-[9px] tracking-[1.4px] text-white sm:text-[10px] sm:tracking-[2px]">
        ABVORA SAMPLE STORE · DEMO PRODUCTS &amp; PRICES
      </div>
      <header className="sticky top-0 z-50 border-b border-[#dedbd2] bg-[#f8f6f1]/95 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:gap-4 sm:px-10 sm:py-5"
        >
          <Link
            href="/"
            aria-label="ABVORA home"
            className="shrink-0 text-xl font-semibold tracking-[4px] sm:text-2xl sm:tracking-[5px]"
          >
            ABVORA<span className="text-[#ad8950]">.</span>
          </Link>

          <NavigationLinks />

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/#products"
              className="hidden border border-[#20251f] px-3 py-2 text-[9px] tracking-[1px] transition-colors hover:bg-[#20251f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] sm:inline-flex sm:px-4 sm:text-[10px] sm:tracking-[1.5px]"
            >
              EXPLORE
            </Link>
            <CartIndicator />
            <details className="relative md:hidden">
              <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 px-2 text-[10px] font-medium tracking-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] [&::-webkit-details-marker]:hidden">
                <span>MENU</span>
                <span aria-hidden="true" className="text-base leading-none">
                  ☰
                </span>
              </summary>
              <div className="absolute right-0 top-[calc(100%+1rem)] z-50 w-[min(18rem,calc(100vw-2.5rem))] border border-[#dedbd2] bg-[#f8f6f1] shadow-lg">
                <NavigationLinks mobile />
              </div>
            </details>
          </div>
        </nav>
      </header>
    </>
  );
}
