import LegalLayout from "./LegalLayout";

const sections = [
  ["Introduction", "This policy explains how CrusherBook, developed by SoftwareBytes (“we”, “us”), collects, uses and protects personal data when you visit crusherbook.com, request a demo, contact us on WhatsApp or use our web and mobile software."],
  ["Information we collect", [
    "Contact and account details: name, business name, mobile number, email, address, GSTIN and login details.",
    "Business records you enter: weighbridge slips and slip photos, vehicle and driver details, boulder entries, bills, stock, party ledgers, payments, diesel, expenses, payroll and attendance.",
    "Payment details: subscription amount, invoice and transaction reference.",
    "Technical data: IP address, device and browser type, usage logs and cookies.",
  ]],
  ["How we use it", [
    "To create your account and provide billing, stock, ledger and reporting features.",
    "To send bills, payment reminders and alerts by WhatsApp, including automatically where your plan and settings allow.",
    "To read uploaded slip photos using AI and fill in entries for you to check (Advanced features).",
    "To arrange demos, give support, move your old data and manage subscriptions.",
    "To keep the service secure, improve it and meet legal and tax duties.",
    "To send product updates or offers, which you can opt out of at any time.",
  ]],
  ["Your customers’ data", "You may enter data about your customers, suppliers, drivers and staff. You decide why it is collected and are responsible for informing them and obtaining any consent required. We process it only to provide our service to you, as agreed with you or as required by law."],
  ["Sharing of information", "We do not sell your personal data. We share it only with:", [
    "service providers such as hosting, payment, messaging and AI processing providers;",
    "government authorities or courts when the law requires it;",
    "a successor business if CrusherBook is merged or transferred.",
  ], "Some providers may process data outside India, as permitted by law. WhatsApp messages are also subject to WhatsApp’s own privacy policy."],
  ["Cookies", "We use cookies to keep you signed in, remember preferences and understand how the website is used. Blocking them in your browser may stop some features from working."],
  ["Security", "We use reasonable technical and organisational safeguards. No system is completely secure, so keep your password private and tell us promptly about any suspected misuse. We will notify affected users and authorities of data breaches as required by law."],
  ["How long we keep data", "We keep data while your account is active and as long as legal, tax and accounting duties require. After your subscription ends, you can ask us for a copy of your data. We then delete or anonymise it, except what the law requires us to keep."],
  ["Your rights", "Subject to applicable law, you may ask to access, correct, update or erase your personal data, withdraw consent, or nominate another person to act for you. Withdrawing consent may limit our ability to provide the service. If your concern is not resolved, you may complain to the Data Protection Board of India where the law allows."],
  ["Children", "Our service is meant for businesses and people aged 18 or above. We do not knowingly collect children’s data."],
  ["Changes and grievances", "We may update this policy and will post the new version here with a new date. For any grievance, contact CrusherBook Support using the details below."],
];

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      path="/privacy-policy"
      heading="Privacy Policy"
      title="Privacy Policy | CrusherBook"
      description="How CrusherBook collects, uses, shares and protects your data in our stone crusher management software."
      sections={sections}
    />
  );
}
