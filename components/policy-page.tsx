import Link from "next/link";
import type { ReactNode } from "react";
import { businessDetails, policyEffectiveDate } from "@/data/business-details";

type PolicyPageProps = {
  title: string;
  introduction: string;
  children: ReactNode;
};

export function PolicyPage({
  title,
  introduction,
  children,
}: PolicyPageProps) {
  return (
    <main className="min-h-[65vh] bg-[#f8f6f1] px-5 py-12 text-[#20251f] sm:px-10 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#77766f]">
          <Link href="/" className="hover:text-[#a1804c]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span aria-current="page">{title}</span>
        </nav>

        <header className="border-b border-[#dedbd2] pb-8">
          <p className="text-[10px] tracking-[3px] text-[#a1804c]">
            ABVORA · {businessDetails.legalName}
          </p>
          <h1 className="mt-3 text-3xl font-light sm:text-4xl">{title}</h1>
          <p className="mt-4 text-sm leading-7 text-[#77766f]">
            {introduction}
          </p>
          <p className="mt-4 text-xs text-[#77766f]">
            Effective date: {policyEffectiveDate}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-7 text-[#55574f]">
          {children}
        </div>

        <aside className="mt-12 border-t border-[#dedbd2] pt-6 text-sm leading-7 text-[#77766f]">
          <p className="font-medium text-[#20251f]">
            Questions about this page?
          </p>
          <p className="mt-1">
            Contact{" "}
            <Link
              href="/contact"
              className="text-[#8b6c3e] underline underline-offset-4"
            >
              Abhinav Tureha Enterprises
            </Link>
            .
          </p>
        </aside>
      </article>
    </main>
  );
}
