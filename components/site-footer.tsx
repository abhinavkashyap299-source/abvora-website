import Link from "next/link";

const footerLinks = [
  { label: "Categories", href: "/#categories" },
  { label: "Collection", href: "/#products" },
  { label: "Our story", href: "/#about" },
  { label: "Contact", href: "/contact" },
  { label: "Shopping bag", href: "/cart" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Shipping policy", href: "/shipping-policy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#171b17] px-6 py-10 text-white sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center sm:flex-row sm:text-left">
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
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-end"
        >
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[9px] uppercase tracking-[1.5px] text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b47b]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-xs leading-6 text-white/50 sm:text-right">
          <p>© 2026 ABVORA. All rights reserved.</p>
          <p>Demo storefront · No orders are processed.</p>
        </div>
      </div>
    </footer>
  );
}
