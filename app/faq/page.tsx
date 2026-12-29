import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQs | ABVORA",
  description: "Frequently asked questions from ABVORA are coming soon.",
};

export default function FaqPage() {
  return (
    <main className="mx-auto min-h-[65vh] w-full max-w-3xl px-5 py-16 text-[#20251f] sm:px-10 sm:py-24">
      <p className="text-[10px] tracking-[3px] text-[#a1804c]">QUICK HELP</p>
      <h1 className="mt-3 text-3xl font-light sm:text-4xl">
        Frequently asked questions
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-[#77766f]">
        Our FAQ is being prepared. For help in the meantime, please get in touch
        with ABVORA.
      </p>
      <Link
        href="/contact"
        className="mt-8 inline-flex min-h-12 items-center border border-[#20251f] px-7 text-[10px] font-semibold tracking-[1.5px] transition-colors hover:bg-[#20251f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a1804c]"
      >
        CONTACT US
      </Link>
    </main>
  );
}
