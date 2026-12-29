"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Collection", href: "/collection" },
  { label: "Men", href: "/collection#collection-products" },
  { label: "Our Story", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenuDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-menu-drawer"
        onClick={() => setOpen(true)}
        className="inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-[#eeece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c] md:hidden"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <button
            type="button"
            aria-label="Dismiss navigation drawer"
            onClick={() => setOpen(false)}
            className="absolute inset-0 size-full bg-[#20251f]/55"
          />
          <aside
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            className="absolute inset-y-0 right-0 w-[min(22rem,88vw)] bg-[#f8f6f1] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#dedbd2] pb-5">
              <p
                id="mobile-menu-title"
                className="text-[10px] font-medium uppercase tracking-[2px]"
              >
                ABVORA Menu
              </p>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="inline-flex size-9 items-center justify-center text-xl text-[#77766f] hover:text-[#20251f] focus-visible:outline-2 focus-visible:outline-[#a1804c]"
              >
                ×
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="mt-4">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-[#dedbd2] py-4 text-sm font-medium uppercase tracking-[1.4px] hover:text-[#a1804c] focus-visible:outline-2 focus-visible:outline-[#a1804c]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
