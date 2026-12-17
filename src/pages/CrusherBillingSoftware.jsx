import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Scale,
  Receipt,
  FileText,
  FileSpreadsheet,
  Boxes,
  BookOpen,
  Truck,
  MessageCircle,
  ChartColumnBig,
  UserCog,
  Calculator,
  ClipboardList,
  Landmark,
  Tags,
  Wallet,
  Replace,
  Users,
  PackageX,
  AlertTriangle,
  Clock3,
  WifiOff,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_TRIAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20to%20start%20the%20free%20trial.`;
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20billing%20software.`;

const PAGE_PATH = '/crusher-billing-software';
const PAGE_TITLE = 'Crusher Billing Software India | GST Invoice & Challan';
const PAGE_DESCRIPTION =
  'Stone crusher billing software in India: GST invoices, challans, per ton/CFT rates, party ledger & WhatsApp bills. From Rs 9,999/yr. Free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whatIsSections = [
  {
    icon: Replace,
    title: 'How it differs from Tally, Excel and generic billing apps',
    text: 'Tally is strong at accounts, and generic billing apps know nothing about a tare weight or a boulder trip. CrusherBook starts at the weighbridge slip, bills per ton or per CFT, reduces stock and updates the party ledger in one step. Your accountant can still take figures into Tally with Excel export (Advanced).',
  },
  {
    icon: Users,
    title: 'Who needs it (crusher owners, dealers, contractors)',
    text: 'Crusher owners who bill trucks every day, quarry operators selling boulders, and dealers and contractors who track site-wise dispatches, manage hired truck trips, verify supplier weights and monitor outstanding balances across buyers. If your munshi still copies slips into a bill book, billing is already costing you money.',
  },
];

const gstItems = [
  {
    icon: Receipt,
    title: 'GST invoice with correct tax slabs',
    text: 'We generate the GST invoice straight from the weighbridge entry, with the right tax slab applied to each material, so there is no retyping and no wrong rate.',
  },
  {
    icon: FileText,
    title: 'Credit notes and debit notes',
    text: 'A load returned or a rate corrected? Issue a credit note or debit note, instead of cancelling and rewriting bills.',
  },
  {
    icon: FileSpreadsheet,
    title: 'GST reports and filing-ready data',
    text: 'CrusherBook tracks input and output GST and exports GST-ready reports in Excel for your accountant or CA.',
  },
];

const challanItems = [
  {
    icon: Scale,
    title: 'Challan from weighbridge slip',
    text: 'Enter gross, tare and net weight, or photograph the kanta parchi and let AI read the date, vehicle number and weights (Advanced). Staff only check and save.',
  },
  {
    icon: ClipboardList,
    title: 'Challan to invoice conversion',
    text: "Bill from the saved slip: pick the party's rate, generate the GST invoice and send it.",
  },
  {
    icon: Truck,
    title: 'Vehicle-wise and trip-wise challan tracking',
    text: "CrusherBook remembers each vehicle's saved tare weight and tracks trips for incoming boulders and your own and hired trucks. Vehicle-wise sales reports show you which load went where, so no load goes unbilled.",
  },
  {
    icon: Landmark,
    title: 'Challan with royalty details',
    text: 'Track mining royalty on every dispatch: quantity, rate and the amount payable to the government. Royalty reports are ready for compliance and audits, without manual calculation.',
  },
];

const featureItems = [
  {
    icon: BookOpen,
    title: 'Party ledger, credit limits and payment reminders',
    text: 'Every party gets a running Dr/Cr khata with sales, receipts, balance and credit limit. Reminders go out on WhatsApp (Advanced), so you chase dues with a tap, not a phone call.',
  },
  {
    icon: Wallet,
    title: 'Receipts and payment history',
    text: "Payments you receive are adjusted against the party's ledger, with full payment history, so pending udhari is always up to date.",
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp sharing and printing of bills',
    text: 'Send bills, transaction updates, pending balance notifications and payment reminders on WhatsApp, automatically on the Advanced plan, or print them straight from the software.',
  },
  {
    icon: Boxes,
    title: 'Stock auto-update on every bill (10mm, 20mm, dust, GSB)',
    text: 'Stock of boulders, aggregate, dust and sand goes down with every bill, tracked by product and grade such as 10mm, 20mm, dust and GSB.',
  },
  {
    icon: ChartColumnBig,
    title: 'Sales, outstanding and profit reports',
    text: 'Get party-wise, material-wise and vehicle-wise sales, automatic daily and monthly reports, and a daily P&L before you leave the plant.',
  },
  {
    icon: UserCog,
    title: 'Multi-user roles and controlled access',
    text: 'Each employee gets their own login with role-based access, so your munshi can bill without seeing your ledgers. The Enterprise plan adds custom user roles.',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Rs 9,999 per year',
    logins: '1',
    features: 'Sales and boulder slips, party ledger, expenses, stock',
  },
  {
    name: 'Advanced',
    price: 'Rs 11,999 per year',
    logins: '3',
    features: 'Everything in Basic, plus automatic WhatsApp alerts, AI slip photo entry and Excel export',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs 13,999 per year',
    logins: '10',
    features: 'Everything in Advanced, plus multi-crusher management and weighbridge integration',
  },
];

const pricingSections = [
  {
    title: 'What affects cost (plan, users and plants)',
    text: 'Cost depends on your plan, the number of employee logins and the number of plants. Multi-plant management and direct weighbridge integration are on Enterprise. There are no hidden setup fees.',
  },
  {
    title: 'Questions to ask before you buy (setup, training, support, upgrades)',
    text: 'Ask every vendor about setup, training, support and upgrade charges. With us there is no hidden setup fee, and our team helps you start with opening balances and move your Excel and Tally data. Every plan includes phone and WhatsApp support plus guided onboarding, with priority support on the Enterprise plan.',
  },
];

const steps = [
  {
    title: 'Weighment slip.',
    text: 'Enter gross, tare and net weight, read them from a slip photo with AI (Advanced), or receive them from the weighbridge (Enterprise).',
  },
  {
    title: 'Challan.',
    text: 'The slip, with vehicle, party and material, becomes the delivery record for the load.',
  },
  {
    title: 'GST invoice.',
    text: "Choose per ton or per CFT billing at the party's rate and generate the GST invoice. Stock goes down automatically.",
  },
  {
    title: 'WhatsApp and payment tracking.',
    text: "Send the bill on WhatsApp (Advanced), then record receipts against the party's ledger.",
  },
];

const comparisonColumns = ['Excel', 'Tally', 'CrusherBook'];

const comparisonRows = [
  { label: 'Bill created from the weighbridge slip', values: ['No', 'No', 'Yes'] },
  { label: 'Per ton and per CFT billing', values: ['Self-built formulas', 'Manual', 'Built in'] },
  { label: 'GST invoices, credit and debit notes', values: ['Manual', 'Yes', 'Yes'] },
  { label: 'Stock updates with every bill', values: ['No', 'Limited', 'Yes'] },
  { label: 'Party ledger updates by itself', values: ['No', 'Yes', 'Yes'] },
  { label: 'WhatsApp bills and reminders (Advanced)', values: ['No', 'No', 'Yes'] },
  { label: 'Daily profit report', values: ['Manual', 'Needs setup', 'Automatic'] },
  { label: 'Built for crusher plants', values: ['No', 'No', 'Yes'] },
];

const problems = [
  {
    icon: PackageX,
    title: 'Missed trips and unbilled loads',
    text: 'A truck crosses the kanta, the slip sits in a drawer, and the bill is never raised. In CrusherBook every weighment is saved the moment it happens and vehicle-wise reports show loads that have not been billed, so a trip cannot quietly disappear.',
  },
  {
    icon: AlertTriangle,
    title: 'Rate errors and disputes',
    text: 'One wrong rate in a bill book, and a party disputes the whole month. With rates set per party and per material, the bill picks the right price every time, and you can open the original entry when a quantity is questioned.',
  },
  {
    icon: Clock3,
    title: 'Delayed collections and untracked dues',
    text: 'Udhari buried in notebooks is money you may never see. A live party ledger shows who owes what next to their credit limit, and WhatsApp reminders (Advanced) nudge them without you picking up the phone.',
  },
];

// An answer can carry a link: "link.text" must appear in the answer, and is shown as a link to "link.to"
const faqItems = [
  {
    question: 'What is crusher billing software?',
    answer: 'Crusher billing software creates GST invoices for crusher plants, handles per ton and per CFT rates, tracks party dues and updates stock automatically. It replaces handwritten bills and Excel sheets. CrusherBook does this from the weighbridge slip onwards, in English and Hindi, from Rs 9,999 per year.',
  },
  {
    question: 'What is the price of crusher billing software in India?',
    answer: 'CrusherBook costs from Rs 9,999 per year, with three plans up to Rs 13,999 per year. Prices vary by features, logins and plants. Check whether setup, training and support cost extra with any vendor. CrusherBook has no hidden setup fee.',
  },
  {
    question: 'Does crusher billing software support GST?',
    answer: 'Yes. CrusherBook creates GST-compliant invoices, credit notes and debit notes with the right tax slabs, tracks input and output GST, and exports GST-ready reports in Excel for your accountant.',
  },
  {
    question: 'What is the GST rate and HSN code for crusher aggregates?',
    answer: 'Crushed stone and aggregates are generally billed under HSN 2517. GST rates can change, so confirm the current rate with your CA or the GST portal before billing.',
  },
  {
    question: 'What is crusher challan software?',
    answer: 'Crusher challan software records each vehicle load with the material, quantity, vehicle number and party. In CrusherBook, the weighbridge sales slip captures the vehicle, party, material and weights right at the gate, and you generate the GST-ready bill directly from that saved entry, with no retyping.',
  },
  {
    question: 'Can I bill per ton and per CFT in the same software?',
    answer: 'Yes. CrusherBook supports both per ton and per CFT billing, so you can charge by weight or volume depending on the party. Rates are set party by party and material by material, which removes manual calculation and rate mistakes.',
  },
  {
    question: 'Is Tally enough for crusher billing?',
    answer: 'Tally handles accounts well, but not weighbridge slips, vehicle-wise sales or stock by product. Many plants run CrusherBook for daily billing and operations, and use Excel export (Advanced) to give their accountant the figures.',
  },
  {
    question: 'Can I send bills on WhatsApp?',
    answer: 'Yes. CrusherBook sends bill details, transaction updates, pending balance notifications and payment reminders to parties on WhatsApp, automatically on the Advanced plan, or you can print bills directly. That speeds up payments and saves you hours of phone calls.',
  },
  {
    question: 'How do I track party dues and outstanding payments?',
    answer: "Use a party ledger that updates with every bill and payment. CrusherBook shows each party's running balance, payment history and credit limit in one ledger, and lets you send pending balance reminders on WhatsApp (Advanced).",
  },
  {
    question: 'Does it connect to the weighbridge?',
    answer: 'Yes, on the Enterprise plan. Weights flow from your weighbridge into the slip, so you do not re-enter anything before billing. On Advanced, you can photograph a slip and AI reads the weights. Read more on our crusher weighbridge software page.',
    link: { text: 'crusher weighbridge software page', to: '/crusher-weighbridge-software' },
  },
];

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

const buildFaqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'Crusher Billing Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};

// Renders structured data as a JSON-LD script tag. "<" is escaped so the JSON can never close the script tag early.
const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);



const faqSchemaJson = `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is crusher billing software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Crusher billing software creates GST invoices for crusher plants, handles per ton and per CFT rates, tracks party dues and updates stock automatically. It replaces handwritten bills and Excel sheets. CrusherBook does this from the weighbridge slip onwards, in English and Hindi, from Rs 9,999 per year."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of crusher billing software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CrusherBook costs from Rs 9,999 per year, with three plans up to Rs 13,999 per year. Prices vary by features, logins and plants. Check whether setup, training and support cost extra with any vendor. CrusherBook has no hidden setup fee."
      }
    },
    {
      "@type": "Question",
      "name": "Does crusher billing software support GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook creates GST-compliant invoices, credit notes and debit notes with the right tax slabs, tracks input and output GST, and exports GST-ready reports in Excel for your accountant."
      }
    },
    {
      "@type": "Question",
      "name": "What is the GST rate and HSN code for crusher aggregates?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Crushed stone and aggregates are generally billed under HSN 2517. GST rates can change, so confirm the current rate with your CA or the GST portal before billing. Do not publish a fixed rate without verifying it on the day of publishing."
      }
    },
    {
      "@type": "Question",
      "name": "What is crusher challan software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Crusher challan software records each vehicle load with the material, quantity, vehicle number and party. In CrusherBook, the weighbridge sales slip captures the vehicle, party, material and weights right at the gate, and you generate the GST-ready bill directly from that saved entry, with no retyping."
      }
    },
    {
      "@type": "Question",
      "name": "Can I bill per ton and per CFT in the same software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook supports both per ton and per CFT billing, so you can charge by weight or volume depending on the party. Rates are set party by party and material by material, which removes manual calculation and rate mistakes."
      }
    },
    {
      "@type": "Question",
      "name": "Is Tally enough for crusher billing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tally handles accounts well, but not weighbridge slips, vehicle-wise sales or stock by product. Many plants run CrusherBook for daily billing and operations, and use Excel export (Advanced) to give their accountant the figures."
      }
    },
    {
      "@type": "Question",
      "name": "Can I send bills on WhatsApp?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook sends bill details, transaction updates, pending balance notifications and payment reminders to parties on WhatsApp, automatically on the Advanced plan, or you can print bills directly. That speeds up payments and saves you hours of phone calls."
      }
    },
    {
      "@type": "Question",
      "name": "How do I track party dues and outstanding payments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use a party ledger that updates with every bill and payment. CrusherBook shows each party's running balance, payment history and credit limit in one ledger, and lets you send pending balance reminders on WhatsApp (Advanced)."
      }
    },
    {
      "@type": "Question",
      "name": "Does it connect to the weighbridge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, on the Enterprise plan. Weights flow from your weighbridge into the slip, so you do not re-enter anything before billing. On Advanced, you can photograph a slip and AI reads the weights. Read more on our crusher weighbridge software page."
      }
    }
  ]
}
`;



/* ------------------------------------------------------------------ */
/* Shared class names (same system as the other pages)                 */
/* ------------------------------------------------------------------ */

const sectionHeading = 'text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold text-brand-navy mb-4 sm:mb-6 leading-tight';
const sectionLead = 'text-sm sm:text-base md:text-lg leading-relaxed text-brand-slate';
const container = 'w-full max-w-5xl mx-auto px-0 sm:px-5 lg:px-6 xl:max-w-6xl';
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-green-700';
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-full border border-brand-orange bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-brand-orange transition hover:-translate-y-0.5 hover:bg-orange-50';
const card = 'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm';
const cardGradient = 'rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm';
const cardRed = 'rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/60 to-white p-6 shadow-sm';
const iconBoxOrange = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange mb-4';
const iconBoxNavy = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy mb-4';
const iconBoxRed = 'flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600 mb-4';
const cardTitle = 'text-lg font-bold text-brand-navy mb-2';
const cardText = 'text-sm sm:text-base leading-relaxed text-brand-slate';
const darkHeading = 'mb-2 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[1.75rem]';
const inputClass = 'w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm sm:text-base text-white placeholder-white/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40';

// "Yes" / "No" get a mark beside the word; other answers ("Manual", "Limited") are shown as written
const ComparisonCell = ({ value, highlight }) => {
  if (value === 'Yes' || value === 'No') {
    const yes = value === 'Yes';
    return (
      <span className={`inline-flex items-center gap-1.5 font-medium ${yes ? 'text-green-700' : 'text-gray-400'}`}>
        {yes ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
        {value}
      </span>
    );
  }
  return <span className={highlight ? 'font-semibold text-brand-navy' : 'text-brand-slate'}>{value}</span>;
};

// A section heading with an optional lead paragraph, centred
const SectionIntro = ({ title, lead }) => (
  <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
    <h2 className={sectionHeading}>{title}</h2>
    {lead && <p className={sectionLead}>{lead}</p>}
  </div>
);

// A grid of icon cards
const CardGrid = ({ items, gridClass, cardClass, iconClass }) => (
  <div className={`grid gap-4 sm:gap-5 ${gridClass}`}>
    {items.map(({ icon: Icon, title, text }) => (
      <div key={title} className={cardClass}>
        <div className={iconClass}>
          <Icon className="h-5 w-5" />
        </div>
        <h3 className={cardTitle}>{title}</h3>
        <p className={cardText}>{text}</p>
      </div>
    ))}
  </div>
);

// Shows an FAQ answer; if the item has a link, that phrase in the answer becomes a link
const FaqAnswer = ({ item }) => {
  if (!item.link || !item.answer.includes(item.link.text)) return item.answer;
  const [before, after] = item.answer.split(item.link.text);
  return (
    <>
      {before}
      <Link to={item.link.to} className="font-medium text-brand-orange hover:underline">{item.link.text}</Link>
      {after}
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const CrusherBillingSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleTrialSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want to start the free trial of the crusher billing software.',
      `Name: ${form.name}`,
      `Phone Number: ${form.phone}`,
      `Plant Location: ${form.location}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const lastColumn = comparisonColumns.length - 1;

  return (
    <div className="w-full">
      <Seo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
        keywords={[
          'crusher billing software',
          'stone crusher billing software',
          'crusher GST billing software',
          'crusher challan software',
          'crusher billing software price in India',
          'per ton and CFT billing software',
          'stone crusher management software',
        ]}
        schema={breadcrumbSchema}
      />
      {/* FAQ structured data, rendered directly so it does not depend on the Seo component */}
      <script type="application/ld+json">
              {faqSchemaJson}
      </script>


      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-5 text-xs sm:text-sm text-white/70">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-white hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">Crusher Billing Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-white mb-4 sm:mb-6">
              Stone Crusher Billing Software in India – GST Invoice, Challan &amp; Party Ledger
            </h1>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Every kanta parchi that leaves your gate is either a bill or a loss. We built CrusherBook as stone crusher billing
              software so each weighment becomes a GST invoice, a stock entry and a party khata entry in a few taps. Plans start
              at Rs 9,999 per year, in English and Hindi, with WhatsApp bills on the Advanced plan.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noreferrer" className={primaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Start Free Trial</span>
              </a>
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What is */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="What Is Crusher Billing Software?"
            lead="Crusher billing software creates GST invoices for crusher plants, handles per ton and per CFT rates, tracks party dues and updates stock with every sale. CrusherBook replaces handwritten bills and Excel sheets, so your billing keeps pace with your weighbridge."
          />
          <CardGrid items={whatIsSections} gridClass="md:grid-cols-2" cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {/* GST billing */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="GST Billing Software for Crusher Plants"
            lead="Our GST billing software for crusher plants keeps your bills compliant and your accountant happy."
          />
          <CardGrid items={gstItems} gridClass="md:grid-cols-3" cardClass={card} iconClass={iconBoxOrange} />
        </div>
      </section>

      {/* Challan */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Crusher Challan Software: Create Delivery Challans in Seconds"
            lead="At the gate, the slip is your delivery record. CrusherBook creates it at the weighbridge with the vehicle, party, material and weights, and you generate the GST-ready bill directly from that saved entry, with no retyping."
          />
          <CardGrid items={challanItems} gridClass="md:grid-cols-2" cardClass={cardGradient} iconClass={iconBoxNavy} />
          <p className="mt-6 text-center text-sm sm:text-base text-brand-slate">
            Learn more about our{' '}
            <Link to="/crusher-weighbridge-software" className="font-medium text-brand-orange hover:underline">
              crusher weighbridge software
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Per ton and per CFT */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Per Ton and Per CFT Billing"
            lead="Some parties buy by weight and some by volume. We let you bill the same material either way."
          />
          <div className="max-w-3xl mx-auto">
            <div className={card}>
              <div className={iconBoxOrange}>
                <Tags className="h-5 w-5" />
              </div>
              <h3 className={cardTitle}>Rate lists by party and material</h3>
              <p className={cardText}>
                Set each party's rate for each material and bill per ton or per CFT, so a bill never goes out at the wrong price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Key Features of CrusherBook Billing Software"
            lead="Billing works best inside a complete stone crusher management software, so everything below talks to your stock and ledger."
          />
          <CardGrid items={featureItems} gridClass="md:grid-cols-2 lg:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxOrange} />
          <p className="mt-6 text-center text-sm sm:text-base text-brand-slate">
            See the full{' '}
            <Link to="/stone-crusher-management-software" className="font-medium text-brand-orange hover:underline">
              stone crusher management software
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Crusher Billing Software Price in India"
            lead="We list our prices openly, with no hidden setup fee."
          />

          <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-4 text-center">CrusherBook pricing (from Rs 9,999/yr)</h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Plan</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Price</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Employee logins</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Billing features</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {plans.map((plan) => (
                  <tr key={plan.name} className={plan.popular ? 'bg-orange-50/60' : ''}>
                    <th scope="row" className="p-3 sm:p-4 text-left font-bold text-brand-navy">{plan.name}</th>
                    <td className="p-3 sm:p-4 font-semibold text-brand-navy whitespace-nowrap">{plan.price}</td>
                    <td className="p-3 sm:p-4 text-center text-brand-slate">{plan.logins}</td>
                    <td className="p-3 sm:p-4 leading-relaxed text-brand-slate">{plan.features}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-orange/30 bg-gradient-to-br from-orange-50 via-white to-white p-5 sm:p-6">
            <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden />
            <p className="text-sm sm:text-base leading-relaxed text-brand-navy">
              Working at a quarry with weak internet? We also offer an Offline Variant on a one-time lifetime plan, with no
              recurring subscription.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
            {pricingSections.map(({ title, text }) => (
              <div key={title} className={card}>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noreferrer" className={primaryButton}>
              <MessageCircle className="h-4 w-4" />
              <span>Start Free Trial</span>
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              How Crusher Billing Works: Slip to Payment in 4 Steps
            </h2>
          </div>
          <ol className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className={darkHeading}>{title}</h3>
                <p className="text-sm leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="CrusherBook vs Tally vs Excel for Crusher Billing"
            lead="Tally and Excel start after the weighment. We start at the kanta."
          />
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">What you need</th>
                  {comparisonColumns.map((column, index) => (
                    <th
                      key={column}
                      scope="col"
                      className={`p-3 sm:p-4 text-center font-bold ${index === lastColumn ? 'text-brand-orange' : ''}`}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-3 sm:p-4 text-left font-medium text-brand-navy">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={index} className={`p-3 sm:p-4 text-center ${index === lastColumn ? 'bg-orange-50/60' : ''}`}>
                        <ComparisonCell value={value} highlight={index === lastColumn} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Common problems */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Common Billing Problems in Crusher Plants and How Software Solves Them"
            lead="These are the three leaks we hear about most from crusher owners."
          />
          <CardGrid items={problems} gridClass="md:grid-cols-3" cardClass={cardRed} iconClass={iconBoxRed} />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-to-b from-gray-50 via-white to-gray-50/50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {faqItems.map((item, index) => {
              const open = expandedFAQ === index;
              return (
                <div key={item.question} className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setExpandedFAQ(open ? -1 : index)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-3"
                    >
                      <span className="text-base sm:text-lg font-bold text-brand-navy">{item.question}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-brand-navy transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </h3>
                  {/* Kept in the DOM when closed so crawlers read every answer */}
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!open}
                    className="border-t border-gray-100 px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                      <FaqAnswer item={item} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA with form */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              Start Your Free Trial of Crusher Billing Software
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Try CrusherBook on your own slips for 14 days. Our team sets up your plant and moves your old data, and you decide
              after seeing your own bills.
            </p>
          </div>

          <form onSubmit={handleTrialSubmit} className="mx-auto mt-8 sm:mt-10 max-w-3xl rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="trial-name" className="mb-1.5 block text-left text-sm font-medium text-white/90">Name</label>
                <input
                  id="trial-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField('name')}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="trial-phone" className="mb-1.5 block text-left text-sm font-medium text-white/90">Phone Number</label>
                <input
                  id="trial-phone"
                  type="tel"
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={updateField('phone')}
                  placeholder="Your phone number"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="trial-location" className="mb-1.5 block text-left text-sm font-medium text-white/90">Plant Location</label>
                <input
                  id="trial-location"
                  type="text"
                  name="location"
                  autoComplete="address-level2"
                  value={form.location}
                  onChange={updateField('location')}
                  placeholder="City or district"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <button type="submit" className={primaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Start Free Trial</span>
              </button>
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CrusherBillingSoftware;