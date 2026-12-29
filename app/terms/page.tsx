import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { businessDetails } from "@/data/business-details";

export const metadata: Metadata = {
  title: "Terms and Conditions | ABVORA",
  description:
    "Terms for using the ABVORA website, operated by Abhinav Tureha Enterprises.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms and Conditions"
      introduction="These terms cover your use of the ABVORA website and its current storefront preview."
    >
      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          1. Website operator
        </h2>
        <p className="mt-2">
          This website is operated by {businessDetails.legalName},{" "}
          {businessDetails.address} (&quot;ABVORA&quot;, &quot;we&quot;,
          &quot;us&quot;, or &quot;our&quot;).
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          2. Current storefront status
        </h2>
        <p className="mt-2">
          The products and prices currently shown are illustrative samples and
          are not offers for sale. The shopping bag is a browser-local preview.
          The checkout form does not submit an order or collect payment. An
          order is not accepted through this website unless and until the
          business confirms an ordering process and the specific order in
          writing.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          3. Product and price information
        </h2>
        <p className="mt-2">
          Product names, images, descriptions, specifications, availability,
          and prices may change. Before any future sale is accepted, the
          business will confirm the actual product details, total price,
          applicable charges, delivery terms, and payment method. Sample
          storefront content should not be relied on as a final product
          specification or quotation.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          4. Acceptable use and intellectual property
        </h2>
        <p className="mt-2">
          Use the website lawfully and do not interfere with its operation or
          attempt to access systems or information that are not made available
          to you. ABVORA branding and original website content belong to their
          respective rights holders. Third-party images and materials remain
          subject to their own licences and terms.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          5. Liability and applicable law
        </h2>
        <p className="mt-2">
          The storefront preview is provided for general information and may
          contain incomplete sample content. Nothing in these terms excludes
          rights or remedies that cannot be excluded under applicable law.
          These terms are subject to the laws of India.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">6. Contact</h2>
        <p className="mt-2">
          For questions about these terms, contact {businessDetails.legalName}
          at{" "}
          <a
            href={`mailto:${businessDetails.email}`}
            className="text-[#8b6c3e] underline underline-offset-4"
          >
            {businessDetails.email}
          </a>{" "}
          or {businessDetails.phone}.
        </p>
      </section>
    </PolicyPage>
  );
}
