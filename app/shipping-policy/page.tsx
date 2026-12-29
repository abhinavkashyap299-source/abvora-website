import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { businessDetails } from "@/data/business-details";

export const metadata: Metadata = {
  title: "Shipping and Dispatch Policy | ABVORA",
  description:
    "ABVORA standard dispatch timing, delivery information, and shipping support.",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      title="Shipping and Dispatch Policy"
      introduction="This page explains standard dispatch timing and how delivery details will be confirmed for orders accepted by Abhinav Tureha Enterprises."
    >
      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          1. Standard dispatch
        </h2>
        <p className="mt-2">
          Standard orders are expected to be dispatched within 2–3 working
          days after order confirmation and completion of any required payment
          step. Dispatch is the handover of a parcel to a delivery service; it
          is not the delivery date.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          2. Delivery area, charges, and transit time
        </h2>
        <p className="mt-2">
          Available delivery destinations, shipping charges, and estimated
          transit times will be confirmed before an order is accepted. This
          website does not currently provide a live shipping calculator or
          accept orders through checkout. Dispatch and delivery estimates may
          vary due to the destination, carrier operations, weather, or other
          circumstances outside the business&apos;s control.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          3. Address and delivery updates
        </h2>
        <p className="mt-2">
          Please provide a complete and accurate delivery address and a
          reachable contact number when an order is arranged. If tracking or a
          dispatch update is available for an order, the business will share
          it using the contact method confirmed for that order.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          4. Delays or delivery concerns
        </h2>
        <p className="mt-2">
          Contact us if a parcel is delayed, marked delivered but not received,
          or arrives visibly damaged. We will review the information and
          coordinate next steps with the delivery service where applicable.
          This policy does not limit rights provided by applicable law.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">5. Contact us</h2>
        <p className="mt-2">
          For shipping questions, contact {businessDetails.legalName} at{" "}
          <a
            href={`mailto:${businessDetails.email}?subject=ABVORA%20shipping%20question`}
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
