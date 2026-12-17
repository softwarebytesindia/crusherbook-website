import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Receipt,
  FileText,
  FileSpreadsheet,
  BookOpen,
  Truck,
  MessageCircle,
  ChartColumnBig,
  UserCog,
  Calculator,
  Landmark,
  Wallet,
  Fuel,
  Replace,
  Users,
  ShieldCheck,
  ArrowRightLeft,
  Clock3,
  Shuffle,
  WifiOff,
  Phone,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */




const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_TRIAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20to%20start%20the%20free%20trial.`;
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20accounting%20software.`;
const CALL_URL = `tel:+${WHATSAPP_NUMBER}`;

const PAGE_PATH = '/stone-crusher-accounting-software';
const PAGE_TITLE = 'Stone Crusher Accounting Software India | CrusherBook';
const PAGE_DESCRIPTION =
  'Stone crusher accounting software in India: party ledger, GST billing, payments, outstanding & reports in one system. From Rs 9,999/yr. Free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whatIsSections = [
  {
    icon: Replace,
    title: 'How it differs from Tally and general accounting software',
    text: 'Tally is excellent for final accounts, but it does not know a weighbridge slip, a boulder trip or stock by product. CrusherBook starts at the weighment, and your accountant takes the figures forward through Excel export on the Advanced plan.',
  },
  {
    icon: Users,
    title: 'Who needs it (owners, accountants, multi-plant groups)',
    text: "Owners who want to know exactly who owes them money today, accountants tired of reconciling paper slips with ledgers, and groups running several crusher plants who need every site's numbers side by side in one login, on the Enterprise plan.",
  },
];

const ledgerItems = [
  {
    icon: BookOpen,
    title: 'Party-wise Ledger with Opening Balance, Bills and Payments',
    text: 'Every party gets a running Dr/Cr khata with sales, payments and balance. We help you start with opening balances for parties, so your first day on CrusherBook matches your register.',
  },
  {
    icon: ShieldCheck,
    title: 'Outstanding Balances and Credit Limits',
    text: "See each party's pending amount, payment history and credit limit in one ledger, so you know who to chase before you load the next truck, not after the udhari grows.",
  },
  {
    icon: MessageCircle,
    title: 'Payment Reminders on WhatsApp',
    text: 'Send pending balance notifications and payment reminders to parties on WhatsApp, automatically on the Advanced plan, so you collect your dues without making a single phone call or visit yourself.',
  },
  {
    icon: ArrowRightLeft,
    title: 'Switching From Registers, Excel or Tally',
    text: 'Our team can import your data from Excel and Tally, so you do not retype old party history, and your opening balances are ready before your first bill goes out.',
  },
];

const gstItems = [
  {
    icon: Receipt,
    title: 'GST Invoices with Correct Tax Slabs',
    text: 'We generate GST-compliant invoices straight from the weighbridge entry, with the right tax slab applied to each material, so there is no retyping and no wrong rate. Credit notes and debit notes are covered.',
  },
  {
    icon: FileText,
    title: 'GST-Ready Reports and Input Credit Tracking',
    text: 'CrusherBook tracks input and output GST and exports GST-ready reports in Excel for your accountant or CA, so month-end filing starts from clean data that already matches your weighbridge entries, stock and party ledger.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Excel Export for Your Accountant',
    text: 'On the Advanced plan, your accountant gets Excel exports of your reports, which carry easily into Tally or any other software they use for final accounts and returns, with no retyping and no screenshots.',
  },
];

const featureItems = [
  {
    icon: Wallet,
    title: 'Receipts and Payment History',
    text: "Payments you receive are adjusted against the party's ledger, with full payment history, so pending udhari is always up to date and nobody argues about what was paid.",
  },
  {
    icon: Fuel,
    title: 'Expense Tracking (Diesel, Labour, Blasting, Repairs, Royalty)',
    text: 'Record diesel, labour, blasting, repair and other costs, and see how each one affects your profit. We track mining royalty on every dispatch, with quantity, rate and amount.',
  },
  {
    icon: Truck,
    title: 'Supplier and Vendor Payables',
    text: 'When a boulder trip arrives from the mine or a supplier, the supplier ledger updates at once, so you always know what you owe and to whom, today.',
  },
  {
    icon: Landmark,
    title: 'Cash and Bank',
    text: 'Keep cash and bank entries alongside your party ledger, so your daily books match the weighbridge and the cash in your hand matches the books every single evening.',
  },
  {
    icon: ChartColumnBig,
    title: 'Profit and Loss by Plant',
    text: 'Get an automatic daily P&L, and with multiple plants (Enterprise), see stock and profit for each crusher and for all of them together on one screen, every day.',
  },
  {
    icon: UserCog,
    title: 'Role-Based Access',
    text: 'Each employee gets their own login with role-based access, so your munshi can enter slips without seeing your ledgers. Enterprise adds custom user roles for much finer control.',
  },
];

const steps = [
  {
    title: 'Weighment.',
    text: 'Enter gross, tare and net weight, read them from a slip photo with AI (Advanced), or receive them directly from the weighbridge itself (Enterprise).',
  },
  {
    title: 'Sales slip.',
    text: 'The slip, with vehicle, party, material and weights, becomes the delivery record for the load, ready to bill the moment you save it.',
  },
  {
    title: 'Invoice.',
    text: "Choose per ton or per CFT billing at the party's own rate and generate the GST invoice in a few taps, with no retyping.",
  },
  {
    title: 'Ledger and stock update.',
    text: "The sale posts to the party's ledger and stock goes down automatically, with no second entry and no month-end reconciliation work.",
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Rs 9,999 per year',
    logins: '1',
    features: 'Crusher entry, sales and boulder slips, party ledger, expenses and stock, in one place',
  },
  {
    name: 'Advanced',
    price: 'Rs 11,999 per year',
    logins: '3',
    features: 'Everything in Basic plus automatic WhatsApp alerts, AI slip photo entry and Excel export',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs 13,999 per year',
    logins: '10',
    features: 'Everything in Advanced plus multi-crusher management, weighbridge integration, custom user roles and priority support',
  },
];

const costFactors = ['Users.', 'Plants.', 'Customization.'];

const comparisonColumns = ['Excel', 'Tally', 'CrusherBook'];

const comparisonRows = [
  { label: 'Weighbridge entry posts to the ledger', values: ['No', 'No', 'Yes'] },
  { label: 'Party ledger with credit limits', values: ['Manual', 'Yes', 'Yes'] },
  { label: 'GST invoices, credit and debit notes', values: ['Manual', 'Yes', 'Yes'] },
  { label: 'Stock reduces with every sale', values: ['No', 'Limited', 'Yes'] },
  { label: 'Expenses against daily profit', values: ['Manual', 'Needs setup', 'Automatic'] },
  { label: 'Daily P&L report', values: ['Manual', 'Needs setup', 'Automatic'] },
  { label: 'WhatsApp payment reminders (Advanced)', values: ['No', 'No', 'Yes'] },
  { label: 'Built for crusher plants', values: ['No', 'No', 'Yes'] },
];

const problems = [
  {
    icon: Clock3,
    title: 'Untracked Dues and Bad Debts',
    text: 'Udhari buried in notebooks is money you may never see. A party ledger shows who owes what next to their credit limit, and WhatsApp reminders (Advanced) nudge them before the amount becomes bad debt.',
  },
  {
    icon: Shuffle,
    title: 'Mismatch between Sales, Stock and Cash',
    text: 'When the weighbridge, the register and the cash box are written separately, they never agree. In CrusherBook one weighment updates the sale, the stock and the party ledger together, so the figures tie up.',
  },
  {
    icon: Calculator,
    title: 'No Clear Profit Per Product or Party',
    text: "If you cannot see what a day's sales cost you in boulders, diesel, hire and salary, you are guessing. Our daily P&L shows the real profit, and party-wise and material-wise sales show its source.",
  },
];

const reports = [
  { label: 'Outstanding', text: 'pending amounts and payment history by party' },
  { label: 'Sales', text: 'party-wise, material-wise and vehicle-wise totals, updated daily' },
  { label: 'Expense', text: 'diesel, labour, blasting, repairs and other costs' },
  { label: 'P&L', text: 'automatic daily and monthly profit and loss' },
  { label: 'Stock', text: 'boulders, aggregate, dust and sand in real-time' },
  { label: 'GST', text: 'GST-ready reports in Excel for your accountant' },
];

const faqItems = [
  {
    question: 'What is stone crusher accounting software?',
    answer: 'Stone crusher accounting software is accounting built for crusher plants. It records sales, payments, party dues, expenses and GST, and links them to weighbridge and stock data so your accounts stay accurate without double entry. CrusherBook does this in English and Hindi, on any device, from Rs 9,999 per year.',
  },
  {
    question: 'What is crusher party ledger software?',
    answer: "Crusher party ledger software keeps a running account for each customer or supplier, with bills, payments and the outstanding balance. CrusherBook shows each party's balance, payment history and credit limit in one ledger, and sends pending balance reminders on WhatsApp on the Advanced plan, so collections stop depending on memory.",
  },
  {
    question: 'What is the price of stone crusher accounting software in India?',
    answer: 'CrusherBook costs from Rs 9,999 per year, with three plans going up to Rs 13,999 per year. Prices vary by features, logins and plants. Check whether setup, training and support cost extra with any vendor. CrusherBook has no hidden setup fee and includes phone and WhatsApp support on every plan.',
  },
  {
    question: 'Does crusher accounting software support GST?',
    answer: 'Yes. CrusherBook creates GST-compliant invoices, credit notes and debit notes with the right tax slabs, tracks input and output GST, and exports GST-ready reports in Excel for your accountant. The invoice comes straight from the weighbridge entry, so there is no retyping and no wrong tax slab on any bill.',
  },
  {
    question: 'Is Tally enough for a stone crusher plant?',
    answer: 'No. Tally covers accounts but not weighbridge slips, vehicle-wise sales or crusher stock by product. Many plants run CrusherBook for daily operations and use Excel export (Advanced) to give their accountant the figures for final accounts. That way nobody enters the same trip twice, and nothing is lost in between.',
  },
  {
    question: 'How do I track outstanding payments from parties?',
    answer: "Use a party ledger that updates with every bill and receipt. CrusherBook shows each party's running balance, payment history and credit limit, and lets you send pending balance reminders on WhatsApp (Advanced), so you know exactly who to chase first every single day and who has already paid in full.",
  },
  {
    question: 'Can I track plant expenses like diesel and labour?',
    answer: 'Yes. You can record diesel, labour, blasting, repair and other daily expenses and see how each one affects your profit. CrusherBook also tracks diesel consumption and mining royalty on every dispatch, so you can see exactly where your margin goes while there is still time to fix it, not after.',
  },
  {
    question: 'Can I manage accounts for multiple crusher plants?',
    answer: "Yes. The Enterprise plan lets you manage several plants from one login and see stock, sales, expenses and profit for each plant, separately or together. Each plant's data stays separate, and one dashboard shows the whole group, so owners compare their sites without calling every manager for numbers each evening.",
  },
  {
    question: 'Can accounts connect with billing and the weighbridge?',
    answer: 'Yes. In CrusherBook, a weighment creates the sales slip, you generate the GST invoice from it, and the invoice posts to the party ledger and stock automatically. On the Enterprise plan, weights flow from the weighbridge itself, so nobody keys anything in at the gate, and nothing is typed twice.',
  },
  {
    question: 'Can my accountant access the data?',
    answer: 'Yes. You can give your accountant a separate login with limited permissions on plans with multiple logins, and export reports in Excel on the Advanced plan for filing and audits. Enterprise adds custom user roles, so you decide exactly what they can see and what stays completely private to you.',
  },
];

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */


const faqSchemaJson = `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is stone crusher accounting software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Stone crusher accounting software is accounting built for crusher plants. It records sales, payments, party dues, expenses and GST, and links them to weighbridge and stock data so your accounts stay accurate without double entry. CrusherBook does this in English and Hindi, on any device, from Rs 9,999 per year."
      }
    },
    {
      "@type": "Question",
      "name": "What is crusher party ledger software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Crusher party ledger software keeps a running account for each customer or supplier, with bills, payments and the outstanding balance. CrusherBook shows each party's balance, payment history and credit limit in one ledger, and sends pending balance reminders on WhatsApp on the Advanced plan, so collections stop depending on memory."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of stone crusher accounting software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CrusherBook costs from Rs 9,999 per year, with three plans going up to Rs 13,999 per year. Prices vary by features, logins and plants. Check whether setup, training and support cost extra with any vendor. CrusherBook has no hidden setup fee and includes phone and WhatsApp support on every plan."
      }
    },
    {
      "@type": "Question",
      "name": "Does crusher accounting software support GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook creates GST-compliant invoices, credit notes and debit notes with the right tax slabs, tracks input and output GST, and exports GST-ready reports in Excel for your accountant. The invoice comes straight from the weighbridge entry, so there is no retyping and no wrong tax slab on any bill."
      }
    },
    {
      "@type": "Question",
      "name": "Is Tally enough for a stone crusher plant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Tally covers accounts but not weighbridge slips, vehicle-wise sales or crusher stock by product. Many plants run CrusherBook for daily operations and use Excel export (Advanced) to give their accountant the figures for final accounts. That way nobody enters the same trip twice, and nothing is lost in between."
      }
    },
    {
      "@type": "Question",
      "name": "How do I track outstanding payments from parties?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use a party ledger that updates with every bill and receipt. CrusherBook shows each party's running balance, payment history and credit limit, and lets you send pending balance reminders on WhatsApp (Advanced), so you know exactly who to chase first every single day and who has already paid in full."
      }
    },
    {
      "@type": "Question",
      "name": "Can I track plant expenses like diesel and labour?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can record diesel, labour, blasting, repair and other daily expenses and see how each one affects your profit. CrusherBook also tracks diesel consumption and mining royalty on every dispatch, so you can see exactly where your margin goes while there is still time to fix it, not after."
      }
    },
    {
      "@type": "Question",
      "name": "Can I manage accounts for multiple crusher plants?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The Enterprise plan lets you manage several plants from one login and see stock, sales, expenses and profit for each plant, separately or together. Each plant's data stays separate, and one dashboard shows the whole group, so owners compare their sites without calling every manager for numbers each evening."
      }
    },
    {
      "@type": "Question",
      "name": "Can accounts connect with billing and the weighbridge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. In CrusherBook, a weighment creates the sales slip, you generate the GST invoice from it, and the invoice posts to the party ledger and stock automatically. On the Enterprise plan, weights flow from the weighbridge itself, so nobody keys anything in at the gate, and nothing is typed twice."
      }
    },
    {
      "@type": "Question",
      "name": "Can my accountant access the data?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can give your accountant a separate login with limited permissions on plans with multiple logins, and export reports in Excel on the Advanced plan for filing and audits. Enterprise adds custom user roles, so you decide exactly what they can see and what stays completely private to you."
      }
    }
  ]
}
`;


const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'Stone Crusher Accounting Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};

// Renders structured data as a JSON-LD script tag. "<" is escaped so the JSON can never close the script tag early.
const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);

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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const StoneCrusherAccountingSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleTrialSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want to start the free trial of the crusher accounting software.',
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
          'stone crusher accounting software',
          'crusher accounting software',
          'crusher party ledger software',
          'crusher accounting software with GST',
          'stone crusher accounting software price in India',
          'stone crusher management software',
        ]}
        schema={breadcrumbSchema}
      />
     
<script type="application/ld+json">
  {faqSchemaJson}
</script>

      {/* Hero (light style, same as the quarry page) */}
      <section className="bg-gradient-to-b from-orange-50/70 via-white to-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-4 text-xs sm:text-sm text-brand-slate">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-brand-orange hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-brand-navy">Stone Crusher Accounting Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center rounded-full border border-brand-orange/20 bg-brand-orange/10 px-4 py-1 text-xs sm:text-sm font-semibold text-brand-orange mb-4">
              Crusher Accounting
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-brand-navy mb-4 sm:mb-6">
              Stone Crusher Accounting Software in India – Party Ledger, GST &amp; Payments in One Place
            </h1>
            <p className={sectionLead}>
              If your accounts only catch up with your weighbridge at month end, you are always looking at old news. We built
              CrusherBook as stone crusher accounting software where every weighment posts to the party khata, stock and daily
              profit by itself. Plans start at Rs 9,999 per year, in English and Hindi, on mobile and computer.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noreferrer" className={primaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Get Free Demo on WhatsApp</span>
              </a>
              <a href={CALL_URL} className={secondaryButton}>
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-brand-slate">
              Plans from Rs 9,999/year ·{' '}
              <Link to="/pricing" className="font-medium text-brand-orange hover:underline">See pricing</Link>
            </p>
          </div>
        </div>
      </section>

      {/* What is */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="What Is Stone Crusher Accounting Software?"
            lead="Stone crusher accounting software records sales, receipts, party dues, expenses and GST for a crusher plant, and links them to weighbridge and stock data. Because the numbers come from the kanta, your accounts stay accurate without anyone entering the same trip twice."
          />
          <CardGrid items={whatIsSections} gridClass="md:grid-cols-2" cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {/* Party ledger */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Crusher Party Ledger Software"
            lead="Udhari is the lifeblood of a crusher plant, and also its biggest risk. Our crusher party ledger software keeps it in view."
          />
          <CardGrid items={ledgerItems} gridClass="md:grid-cols-2" cardClass={card} iconClass={iconBoxOrange} />
        </div>
      </section>

      {/* GST */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Crusher Accounting Software with GST"
            lead="GST should not mean a weekend of reconciliation at the end of every month."
          />
          <CardGrid items={gstItems} gridClass="md:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxNavy} />
          <p className="mt-6 text-center text-sm sm:text-base text-brand-slate">
            See how invoices are made in our{' '}
            <Link to="/crusher-billing-software" className="font-medium text-brand-orange hover:underline">
              crusher billing software
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Key accounting features */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Key Accounting Features for Crusher Plants"
            lead="These sit inside our complete stone crusher management software, so accounts, stock and the weighbridge always agree."
          />
          <CardGrid items={featureItems} gridClass="md:grid-cols-2 lg:grid-cols-3" cardClass={card} iconClass={iconBoxOrange} />
          <p className="mt-6 text-center text-sm sm:text-base text-brand-slate">
            See the full{' '}
            <Link to="/stone-crusher-management-software" className="font-medium text-brand-orange hover:underline">
              stone crusher management software
            </Link>
            .
          </p>
        </div>
      </section>

      {/* How accounts update */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              How Accounts Update Automatically from the Weighbridge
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

      {/* Pricing */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Stone Crusher Accounting Software Price in India"
            lead="We list our prices openly, with no hidden setup fee."
          />

          <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-4 text-center">CrusherBook Pricing (from Rs 9,999/yr)</h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Plan</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Price</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Employee logins</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Accounting features</th>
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

          <div className="mt-6 sm:mt-8 max-w-3xl mx-auto">
            <div className={cardGradient}>
              <h3 className={cardTitle}>What Affects the Cost?</h3>
              <ul className="flex flex-wrap gap-2">
                {costFactors.map((factor) => (
                  <li
                    key={factor}
                    className="rounded-full border border-brand-orange/30 bg-brand-orange/10 px-4 py-1.5 text-sm font-semibold text-brand-navy"
                  >
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a href={WHATSAPP_TRIAL_URL} target="_blank" rel="noreferrer" className={primaryButton}>
              <MessageCircle className="h-4 w-4" />
              <span>Start Free Trial</span>
            </a>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="CrusherBook vs Tally vs Excel for Crusher Accounting"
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

      {/* Problems */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Problems Crusher Owners Face with Manual Accounting"
            lead="These are the three leaks we hear about most from crusher owners."
          />
          <CardGrid items={problems} gridClass="md:grid-cols-3" cardClass={cardRed} iconClass={iconBoxRed} />
        </div>
      </section>

      {/* Reports */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Reports Crusher Owners Can Trust"
            lead="Every report comes from the same weighbridge entries, so they match each other."
          />
          <ul className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map(({ label, text }) => (
              <li key={label} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden />
                <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                  <strong className="font-bold text-brand-navy">{label}:</strong> {text}
                </p>
              </li>
            ))}
          </ul>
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
                    <p className="text-sm sm:text-base leading-relaxed text-brand-slate">{item.answer}</p>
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
              Start Your Free Trial of Crusher Accounting Software
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Try CrusherBook on your own slips for 14 days. Our team sets up your plant and moves your old data, and you decide
              after seeing your own ledger.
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

export default StoneCrusherAccountingSoftware;