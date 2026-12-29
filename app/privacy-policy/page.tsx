import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { businessDetails } from "@/data/business-details";

export const metadata: Metadata = {
  title: "Privacy Policy | ABVORA",
  description:
    "Learn how Abhinav Tureha Enterprises handles information when you visit ABVORA or contact the business.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      introduction="This policy explains what information may be handled when you visit ABVORA, use the shopping bag or wishlist, or contact the business."
    >
      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          1. Who operates this website
        </h2>
        <p className="mt-2">
          ABVORA is operated by {businessDetails.legalName}, at{" "}
          {businessDetails.address}. You can reach the business at{" "}
          <a
            href={`mailto:${businessDetails.email}`}
            className="text-[#8b6c3e] underline underline-offset-4"
          >
            {businessDetails.email}
          </a>{" "}
          or{" "}
          <a
            href={`tel:${businessDetails.phoneHref}`}
            className="text-[#8b6c3e] underline underline-offset-4"
          >
            {businessDetails.phone}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          2. Information handled by this site
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            The shopping bag and wishlist are stored in your browser&apos;s
            local storage. They are not accounts and are not synced between
            devices.
          </li>
          <li>
            The checkout page is a preview. Information typed into its fields
            is not submitted to or stored by ABVORA.
          </li>
          <li>
            If you contact the business by email or phone, the business will
            receive the contact information and message you choose to provide.
          </li>
          <li>
            Newsletter signup is a preview. Email addresses entered in that
            form are not submitted or saved.
          </li>
          <li>
            Product imagery is served from ABVORA&apos;s static website files;
            the current pages do not request product images from an external
            image host.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          3. How information may be used
        </h2>
        <p className="mt-2">
          Information sent directly to the business is used to respond to your
          enquiry and handle related follow-up. If online ordering or other
          services are added later, this policy will be updated to explain the
          information they require and how it is used before those features
          are offered.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          4. Storage, sharing, and security
        </h2>
        <p className="mt-2">
          You can remove your shopping bag and wishlist by clearing this
          site&apos;s local storage in your browser. The current website has no
          customer account, order-processing, or payment service. Information
          sent by email or phone is handled through the relevant communication
          provider. No method of internet transmission or storage can be
          guaranteed completely secure.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          5. Your choices and requests
        </h2>
        <p className="mt-2">
          For questions or requests concerning information you sent directly
          to the business, contact us using the details on the{" "}
          <a
            href="/contact"
            className="text-[#8b6c3e] underline underline-offset-4"
          >
            Contact page
          </a>
          . Requests are handled subject to applicable law and any information
          the business is required to retain.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          6. Changes to this policy
        </h2>
        <p className="mt-2">
          This page may be updated when the website or its data practices
          change. The effective date at the top indicates the current version.
        </p>
      </section>
    </PolicyPage>
  );
}
