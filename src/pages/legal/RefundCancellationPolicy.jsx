import LegalLayout from "./LegalLayout";

const sections = [
  ["Free trial", "Please use the free trial or demo to check that CrusherBook suits your plant before you buy a plan."],
  ["Cancellation", "You may cancel your subscription or choose not to renew at any time by contacting us by email or WhatsApp. Access continues until the end of the paid period."],
  ["Refunds", "Subscription fees are non-refundable once the account is activated, except where the law requires a refund or in these cases:", [
    "You were charged twice or charged the wrong amount.",
    "You paid but we could not activate your account.",
  ]],
  ["How to request a refund", "Contact us within 7 days of payment with your business name, registered mobile number and payment reference."],
  ["Processing time", "Approved refunds are sent to the original payment method, usually within 7 to 10 working days. Your bank may take longer."],
];

export default function RefundCancellationPolicy() {
  return (
    <LegalLayout
      path="/refund-cancellation-policy"
      heading="Refund and Cancellation Policy"
      title="Refund and Cancellation Policy | CrusherBook"
      description="How to cancel a CrusherBook subscription, when refunds apply and how long they take."
      sections={sections}
    />
  );
}
