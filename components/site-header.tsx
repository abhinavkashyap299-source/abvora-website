import Link from "next/link";
import { HeaderActions } from "@/components/header-actions";
import { MobileMenuDrawer } from "@/components/mobile-menu-drawer";
import {
  classCollectionHref,
  niceClassGroups,
} from "@/data/classes";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Collection", href: "/collection" },
  { label: "Men", href: "/collection#collection-products" },
  { label: "Our Story", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

function NavigationLinks() {
  return (
    <div className="hidden items-center gap-5 md:flex lg:gap-8">
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-[10px] font-medium uppercase tracking-[1.4px] transition-colors hover:text-[#a1804c] focus-visible:outline-[#a1804c] lg:text-[11px] lg:tracking-[2px]"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="bg-[#20251f] px-4 py-2 text-center text-[9px] font-medium tracking-[1.5px] text-white sm:text-[10px] sm:tracking-[2px]">
        Discover Everyday Essentials at ABVORA
      </div>
      <header className="sticky top-0 z-50 border-b border-[#dedbd2] bg-[#f8f6f1]/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-3 sm:px-10">
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-2 py-3 sm:gap-4 sm:py-5"
          >
            <Link
              href="/"
              aria-label="ABVORA home"
              className="shrink-0 text-lg font-semibold tracking-[3px] sm:text-2xl sm:tracking-[5px]"
            >
              ABVORA<span className="text-[#ad8950]">.</span>
            </Link>
            <NavigationLinks />
            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
              <HeaderActions />
              <MobileMenuDrawer />
            </div>
          </nav>
          <nav
            aria-label="Shop categories"
            className="overflow-x-auto border-t border-[#dedbd2]"
          >
            <ul className="flex w-max min-w-full items-center gap-6 py-3 sm:gap-8">
              <li>
                <Link
                  href="/collection#collection-products"
                  className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[1.2px] text-[#5f5e56] transition-colors hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-[#a1804c] sm:text-[10px]"
                >
                  All Collection
                </Link>
              </li>
              {niceClassGroups.map((group) => (
                <li key={group.niceClass}>
                  <Link
                    href={classCollectionHref(group.niceClass)}
                    className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[1.2px] text-[#5f5e56] transition-colors hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-[#a1804c] sm:text-[10px]"
                  >
                    {`Class ${group.niceClass} · ${group.name}`}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
