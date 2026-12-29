import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { businessDetails } from "@/data/business-details";

export const metadata: Metadata = {
  title: "Contact ABVORA | Abhinav Tureha Enterprises",
  description:
    "Contact Abhinav Tureha Enterprises, the business behind ABVORA, by email, phone, or post.",
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="Contact ABVORA"
      introduction="For questions about ABVORA, products, or an order arranged with the business, use the contact details below."
    >
      <section>
        <h2 className="text-lg font-medium text-[#20251f]">Business details</h2>
        <dl className="mt-4 grid gap-5 sm:grid-cols-[150px_minmax(0,1fr)]">
          <dt className="font-medium text-[#20251f]">Legal business name</dt>
          <dd>{businessDetails.legalName}</dd>

          <dt className="font-medium text-[#20251f]">Address</dt>
          <dd>{businessDetails.address}</dd>

          <dt className="font-medium text-[#20251f]">Email</dt>
          <dd>
            <a
              href={`mailto:${businessDetails.email}`}
              className="break-all text-[#8b6c3e] underline underline-offset-4"
            >
              {businessDetails.email}
            </a>
          </dd>

          <dt className="font-medium text-[#20251f]">Phone</dt>
          <dd>
            <a
              href={`tel:${businessDetails.phoneHref}`}
              className="text-[#8b6c3e] underline underline-offset-4"
            >
              {businessDetails.phone}
            </a>
          </dd>

          <dt className="font-medium text-[#20251f]">Website</dt>
          <dd>
            <a
              href={businessDetails.website}
              className="text-[#8b6c3e] underline underline-offset-4"
            >
              {businessDetails.website}
            </a>
          </dd>
        </dl>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">Before you write</h2>
        <p className="mt-2">
          The current online shopping bag and checkout are preview features;
          they do not place orders or collect payment. For a return or refund
          request, please include an order reference if one was provided to
          you. Never send payment-card details by email or phone.
        </p>
      </section>
    </PolicyPage>
  );
}
