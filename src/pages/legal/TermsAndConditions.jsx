import LegalLayout from "./LegalLayout";

const sections = [
  ["Acceptance", "By using crusherbook.com or the CrusherBook software, you agree to these terms and our Privacy Policy. If you use it for a business, you confirm you are authorised to accept them for that business."],
  ["Our service", "CrusherBook is software for stone crusher plants covering slips, billing, stock, ledgers, expenses and reports. Features and user limits depend on your plan (Basic, Advanced or Enterprise)."],
  ["Your account", "Keep your login details private. You are responsible for activity under your account and your employee logins."],
  ["Subscription and payment", "Plans are billed yearly at the price shown on our Pricing page or agreed with you, plus applicable taxes. Access may be suspended if a renewal is not paid."],
  ["Your responsibilities", [
    "Enter accurate data and check all entries, including those filled by AI, before relying on them.",
    "Verify bills, GST details and reports before using them for accounts or tax filing.",
    "Send WhatsApp messages only to people who have agreed to receive them.",
    "Do not misuse, copy, resell or try to break into the software.",
  ]],
  ["Data ownership", "Your business data belongs to you. The software, brand and website content belong to us."],
  ["Availability", "We try to keep the service running, but it may be interrupted by maintenance, internet problems, hardware such as weighbridges, or third-party services."],
  ["Limitation of liability", "To the extent the law allows, we are not liable for indirect losses or lost profits. Our total liability is limited to the subscription fee you paid in the previous 12 months."],
  ["Suspension and termination", "We may suspend or close an account that breaks these terms or the law. You may stop using the service at any time; see our Refund and Cancellation Policy."],
  ["Governing law", "These terms are governed by the laws of India. Courts in Raipur, Chhattisgarh have jurisdiction, subject to applicable law."],
  ["Changes", "We may update these terms and will post the new version on this page."],
];

export default function TermsAndConditions() {
  return (
    <LegalLayout
      path="/terms-and-conditions"
      heading="Terms and Conditions"
      title="Terms and Conditions | CrusherBook"
      description="Terms for using CrusherBook stone crusher software: accounts, yearly subscription, data ownership and responsibilities."
      sections={sections}
    />
  );
}
