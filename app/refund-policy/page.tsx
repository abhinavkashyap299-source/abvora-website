import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";
import { businessDetails } from "@/data/business-details";

export const metadata: Metadata = {
  title: "Refund and Return Policy | ABVORA",
  description:
    "ABVORA return window, return request process, and refund processing time.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title="Refund and Return Policy"
      introduction="This policy describes the intended return window and refund process for orders accepted by Abhinav Tureha Enterprises."
    >
      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          1. Return request window
        </h2>
        <p className="mt-2">
          Contact us within 7 days of delivery to request a return. The request
          should include the order reference, the item, and the reason for
          return. The 7-day window is a request period; it does not reduce any
          rights available under applicable consumer-protection law.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          2. Condition and review
        </h2>
        <p className="mt-2">
          For a change-of-mind request, items should be unused and returned
          with their original packaging and included accessories where
          possible. If an item is damaged, defective, incorrect, or not as
          described, contact us promptly with details and photographs if
          available. Applicable legal rights for such items are not limited by
          the condition guidance above. We will confirm whether a return is
          approved and provide instructions before an item is sent back.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          3. Return shipping
        </h2>
        <p className="mt-2">
          Do not send a product to the business address without first
          contacting us and receiving return instructions. Any return-shipping
          responsibility or cost will be confirmed for the request, subject
          to applicable law.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">
          4. Refund processing
        </h2>
        <p className="mt-2">
          Once an eligible returned item has been received and the return is
          approved, the refund will be initiated within 5–7 working days.
          Where a payment method is used, the time for the amount to appear
          after initiation may depend on the bank or payment provider. Any
          applicable refund amount and method will be confirmed for the order.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-[#20251f]">5. Contact us</h2>
        <p className="mt-2">
          Send a return or refund request to{" "}
          <a
            href={`mailto:${businessDetails.email}?subject=ABVORA%20return%20or%20refund%20request`}
            className="text-[#8b6c3e] underline underline-offset-4"
          >
            {businessDetails.email}
          </a>{" "}
          or call {businessDetails.phone}. Include your order reference; do not
          include payment-card details in your message.
        </p>
      </section>
    </PolicyPage>
  );
}
