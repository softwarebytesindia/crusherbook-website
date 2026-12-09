import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Scale,
  Receipt,
  FileText,
  Boxes,
  BookOpen,
  Truck,
  Fuel,
  MessageCircle,
  ChartColumnBig,
  Languages,
  Smartphone,
  ShieldCheck,
  LifeBuoy,
  Users,
  Factory,
  Building2,
  Handshake,
  AlertTriangle,
  Clock3,
  PackageX,
  Phone,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_TRIAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20to%20start%20the%20free%20trial.`;
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20software.`;

const PAGE_PATH = '/stone-crusher-management-software';
const PAGE_TITLE = 'Crusher Management Software India: ERP & GST | CrusherBook';
const PAGE_DESCRIPTION =
  'Stone crusher management software for India: weighbridge, GST billing, per ton/CFT rates, stock & party ledger. From Rs 9,999/yr. Book a free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const whatIsSections = [
  {
    title: 'How crusher plant software replaces registers and Excel',
    text: "A register cannot tell you stock by product, and Excel cannot connect a slip to a party's balance. With CrusherBook, one weighbridge entry updates the sale, the stock and the party ledger together. Nothing is typed twice, and nobody has to reconcile figures at month end.",
    icon: BookOpen,
  },
  {
    title: 'Who needs it (crusher owners, quarry operators, M-sand plants, RMC suppliers)',
    text: 'Any plant that weighs, sells and bills material needs it: stone crusher owners, quarry operators tracking boulders from the mine, and groups running several plants.',
    icon: Factory,
  },
];

const features = [
  {
    icon: Scale,
    title: 'Weighbridge integration and slip printing',
    text: 'Enter gross, tare and net weight, or photograph the kanta parchi and let AI read the vehicle number and weights (Advanced). On the Enterprise plan, weights flow straight from your weighbridge into the slip.',
  },
  {
    icon: Receipt,
    title: 'Per ton and per CFT billing',
    text: "Bill gitti, dust and aggregate by weight or volume at each party's own rate. No more rate mistakes or manual calculation.",
  },
  {
    icon: FileText,
    title: 'GST billing for crusher plants (e-invoice, e-way bill, HSN codes)',
    text: 'Create GST invoices, credit notes and debit notes in a few taps.',
  },
  {
    icon: Boxes,
    title: 'Stock management: aggregate, dust, GSB, boulders',
    text: 'See live stock of boulders, aggregate, dust and sand, going down automatically with every sale.',
  },
  {
    icon: BookOpen,
    title: 'Party ledger, credit limits and payment reminders',
    text: 'Every party gets a running Dr/Cr khata with sales, receipts and balance. Payment reminders go out on WhatsApp (Advanced), so you chase dues with a tap.',
  },
  {
    icon: Truck,
    title: 'Vehicle, driver and trip tracking',
    text: 'Keep vehicle records, own and hired trucks, and machine and vehicle meter readings in one place, so every trip is accounted for.',
  },
  {
    icon: Fuel,
    title: 'Production and diesel/electricity cost tracking',
    text: 'Track boulder production, diesel consumption and daily expenses, so you can see what each plant really costs to run.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp and SMS alerts',
    text: 'Bills and payment reminders reach your parties on WhatsApp, automatically on the Advanced plan.',
  },
  {
    icon: ChartColumnBig,
    title: 'Reports and owner dashboard (mobile)',
    text: 'Get an automatic daily P&L, monthly reports, and party-wise, material-wise and vehicle-wise sales, on your phone, wherever you are.',
  },
];

const localItems = [
  {
    icon: FileText,
    title: 'GST, HSN code and e-way bill compliance',
    text: 'GST invoices come as standard.',
  },
  {
    icon: Languages,
    title: 'Hindi and regional-language support',
    text: 'CrusherBook works in Hindi and English, so your munshi, accountant and staff can use the language they are comfortable with.',
  },
  {
    icon: Smartphone,
    title: 'Works offline and on mobile',
    text: 'Enter slips, check ledgers and view reports from the mobile app or a computer.',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Rs 9,999 per year',
    logins: '1',
    plants: 'Single plant',
    features: 'Crusher entry, sales and boulder slips, party ledger, expenses, stock',
  },
  {
    name: 'Advanced',
    price: 'Rs 11,999 per year',
    logins: '3',
    plants: 'Single plant',
    features: 'Everything in Basic, plus automatic WhatsApp alerts, AI slip photo entry and Excel export',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs 13,999 per year',
    logins: '10',
    plants: 'Multiple plants',
    features: 'Everything in Advanced, plus multi-crusher management and weighbridge integration',
  },
];

const pricingSections = [
  {
    title: 'What affects crusher software cost (users, plants, weighbridge hardware, customization)',
    text: 'Prices vary by features, number of logins and number of plants. Weighbridge integration and multi-plant management add to the cost, so choose the plan that matches your plant.',
  },
  {
    title: 'Hidden costs to check (setup, training, support, upgrades)',
    text: 'Ask every vendor about setup, training, support and upgrade charges. With CrusherBook there is no hidden setup fee, and our team helps you start with opening balances and move your old data.',
  },
];

const problems = [
  {
    icon: AlertTriangle,
    title: 'Weighbridge manipulation and leakage',
    text: 'When slips are written by hand, one changed figure or one missing slip costs real money, and you find out weeks later. CrusherBook records every weighment against a vehicle, a party and a material the moment it happens, and AI slip reading (Advanced) means fewer hands touch the numbers.',
  },
  {
    icon: Clock3,
    title: 'Delayed payments and untracked party dues',
    text: 'Udhari sits in notebooks until someone forgets it. A live party ledger shows exactly who owes what, and WhatsApp reminders (Advanced) nudge them without a phone call.',
  },
  {
    icon: PackageX,
    title: 'Wrong stock and production figures',
    text: 'If the yard never matches the register, you cannot plan blasting, buying or dispatch. When every boulder in and every gitti out updates stock automatically, you know what is in the yard without walking to the plant.',
  },
];

const steps = [
  {
    title: 'Record the weighment.',
    text: 'Enter gross, tare and net weight, or photograph the slip and let AI fill it in (Advanced). On Enterprise, weights come directly from the weighbridge.',
  },
  {
    title: 'Bill the sale.',
    text: "Choose per ton or per CFT billing at the party's rate and generate the GST invoice in a few taps.",
  },
  {
    title: 'Ledger and stock update.',
    text: 'The sale posts to the party ledger and stock goes down automatically, with no second entry.',
  },
  {
    title: 'Send and review.',
    text: 'Send the bill and reminders on WhatsApp (Advanced), then check the daily P&L before you leave the plant.',
  },
];

const comparisonColumns = ['Excel', 'Tally', 'Generic ERP', 'CrusherBook'];

const comparisonRows = [
  { label: 'Weighbridge slip to bill in one step', values: ['No', 'No', 'Rarely', 'Yes'] },
  { label: 'Per ton and CFT billing', values: ['Self-built formulas', 'Manual', 'Usually not available', 'Built in'] },
  { label: 'Stock by crusher product', values: ['Error-prone', 'Limited', 'Limited', 'Real time'] },
  { label: 'Party ledger updates by itself', values: ['No', 'Yes', 'Yes', 'Yes'] },
  { label: 'Daily profit report', values: ['Manual', 'Needs setup', 'Needs setup', 'Automatic'] },
  { label: 'WhatsApp bills and reminders (Advanced)', values: ['No', 'No', 'Varies', 'Yes'] },
  { label: 'Built for crusher plants', values: ['No', 'No', 'No', 'Yes'] },
];

const useCases = [
  {
    icon: Factory,
    title: 'Single-plant owners',
    text: 'Replace the register with sales slips, boulder entry, party dues and daily profit on your phone, without needing an accountant for every small thing.',
  },
  {
    icon: Building2,
    title: 'Multi-plant groups',
    text: 'Manage every plant in one login (Enterprise), with stock, sales, expenses and profit for each plant and for all of them together.',
  },
  {
    icon: Handshake,
    title: 'Contractors and dealers',
    text: 'Track party-wise sales, dues and hired trucks, so you always know what you have supplied and what you are owed.',
  },
];

const proofItems = [
  {
    icon: ShieldCheck,
    title: 'Data security and backup',
    text: 'Your data is backed up and stored securely, and only the people you allow can see it. You decide what each employee can see and edit.',
  },
  {
    icon: LifeBuoy,
    title: 'Implementation and support',
    text: 'Our team sets up your plant, enters your opening balances and can import your Excel and Tally data. We have worked with crusher plant owners for 3+ years, and we support you in Hindi and English. CrusherBook is built by SoftwareBytes, a Raipur-based software company.',
  },
];

const faqItems = [
  {
    question: 'What is stone crusher management software?',
    answer: "Stone crusher management software runs a crusher plant's daily operations: weighbridge entries, billing, stock, production, party accounts and reports. It replaces manual registers and Excel, and reduces leakage and billing errors. CrusherBook does all of this in one software, in English and Hindi, from Rs 9,999 per year.",
  },
  {
    question: 'What is the price of stone crusher software in India?',
    answer: 'CrusherBook costs from Rs 9,999 per year, with three plans going up to Rs 13,999 per year. Prices vary by features, logins and plants. Always check whether setup, training and weighbridge hardware cost extra. CrusherBook has no hidden setup fee.',
  },
  {
    question: 'Does crusher software support GST billing?',
    answer: 'Yes. CrusherBook creates GST invoices, credit notes and debit notes for aggregates, dust and other crusher products, whether you bill per ton or per CFT.',
  },
  {
    question: 'Can it connect to my weighbridge?',
    answer: 'Yes. On the Enterprise plan, weights flow from your weighbridge into the slip. On the Advanced plan, you can photograph the slip and AI reads the vehicle number, gross weight and tare weight. The Basic plan uses manual slip entry.',
  },
  {
    question: 'Can I bill per ton and per CFT in the same software?',
    answer: 'Yes. CrusherBook supports both per ton and per CFT rates, so you can bill the same material by weight or volume. Rates are set party by party and material by material, which removes manual calculation and rate mistakes.',
  },
  {
    question: 'What is the best crusher plant ERP software in India?',
    answer: 'The best choice is the one that fits your plant: weighbridge integration, GST billing, stock tracking, party ledger, mobile access and local support. CrusherBook is built specifically for Indian crusher plants. Start a free trial on your own slips and compare it with any other option.',
  },
  {
    question: 'Is Tally enough for a stone crusher plant?',
    answer: 'Tally is enough for accounts, but not for crusher operations. It does not handle weighbridge slips, stock by product or daily production. Many plants run CrusherBook for operations and use Excel export (Advanced) to hand figures to their accountant.',
  },
  {
    question: 'Can I manage multiple crusher plants in one account?',
    answer: "Yes. The Enterprise plan lets you manage several crusher plants from one login, with sales, stock and expenses for each plant and across all of them. Each plant's data stays separate.",
  },
  {
    question: 'Does it work on mobile?',
    answer: 'Yes. You can enter slips, check ledgers, stock and party dues, and view reports from your phone as well as a computer, so you do not need to be at the plant to know where things stand.',
  },
  {
    question: 'How does it track stock of 10mm, 20mm, dust and GSB?',
    answer: 'It records boulder, aggregate, dust and sand stock in real time, reducing it with every sale, and production reports show your output.',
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
    { '@type': 'ListItem', position: 2, name: 'Stone Crusher Management Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};


const faqSchemaJson = `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is stone crusher management software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Stone crusher management software runs a crusher plant's daily operations: weighbridge entries, billing, stock, production, party accounts and reports. It replaces manual registers and Excel, and reduces leakage and billing errors. CrusherBook does all of this in one software, in English and Hindi, from Rs 9,999 per year."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of stone crusher software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CrusherBook costs from Rs 9,999 per year, with three plans going up to Rs 13,999 per year. Prices vary by features, logins and plants. Always check whether setup, training and weighbridge hardware cost extra. CrusherBook has no hidden setup fee."
      }
    },
    {
      "@type": "Question",
      "name": "Does crusher software support GST billing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook creates GST invoices, credit notes and debit notes for aggregates, dust and other crusher products, whether you bill per ton or per CFT."
      }
    },
    {
      "@type": "Question",
      "name": "Can it connect to my weighbridge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. On the Enterprise plan, weights flow from your weighbridge into the slip. On the Advanced plan, you can photograph the slip and AI reads the vehicle number, gross weight and tare weight. The Basic plan uses manual slip entry."
      }
    },
    {
      "@type": "Question",
      "name": "Can I bill per ton and per CFT in the same software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook supports both per ton and per CFT rates, so you can bill the same material by weight or volume. Rates are set party by party and material by material, which removes manual calculation and rate mistakes."
      }
    },
    {
      "@type": "Question",
      "name": "What is the best crusher plant ERP software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The best choice is the one that fits your plant: weighbridge integration, GST billing, stock tracking, party ledger, mobile access and local support. CrusherBook is built specifically for Indian crusher plants. Start a free trial on your own slips and compare it with any other option."
      }
    },
    {
      "@type": "Question",
      "name": "Is Tally enough for a stone crusher plant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tally is enough for accounts, but not for crusher operations. It does not handle weighbridge slips, stock by product or daily production. Many plants run CrusherBook for operations and use Excel export (Advanced) to hand figures to their accountant."
      }
    },
    {
      "@type": "Question",
      "name": "Can I manage multiple crusher plants in one account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The Enterprise plan lets you manage several crusher plants from one login, with sales, stock and expenses for each plant and across all of them. Each plant's data stays separate."
      }
    },
    {
      "@type": "Question",
      "name": "Does it work on mobile?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can enter slips, check ledgers, stock and party dues, and view reports from your phone as well as a computer, so you do not need to be at the plant to know where things stand."
      }
    },
    {
      "@type": "Question",
      "name": "How does it track stock of 10mm, 20mm, dust and GSB?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It records boulder, aggregate, dust and sand stock in real time, reducing it with every sale, and production reports show your output."
      }
    }
  ]
}
`;


// Renders structured data as a JSON-LD script tag. "<" is escaped so the JSON can never close the script tag early.
const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);

/* ------------------------------------------------------------------ */
/* Shared class names (same system as the Home page)                   */
/* ------------------------------------------------------------------ */

const sectionHeading = 'text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold text-brand-navy mb-4 sm:mb-6 leading-tight';
const sectionLead = 'text-sm sm:text-base md:text-lg leading-relaxed text-brand-slate';
const container = 'w-full max-w-5xl mx-auto px-0 sm:px-5 lg:px-6 xl:max-w-6xl';
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-green-700';
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-full border border-brand-orange bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-brand-orange transition hover:-translate-y-0.5 hover:bg-orange-50';
const card = 'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm';
const cardGradient = 'rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm';
const iconBoxOrange = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange mb-4';
const iconBoxNavy = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy mb-4';
const cardTitle = 'text-lg font-bold text-brand-navy mb-2';
const cardText = 'text-sm sm:text-base leading-relaxed text-brand-slate';
const darkHeading = 'mb-2 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[1.75rem]';
const inputClass = 'w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm sm:text-base text-white placeholder-white/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40';

// "Yes" / "No" get a mark beside the word; other answers ("Manual", "Real time") are shown as written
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const StoneCrusherManagementSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleTrialSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want to start the free trial.',
      `Name: ${form.name}`,
      `Phone Number: ${form.phone}`,
      `Plant Location: ${form.location}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      <Seo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
        keywords={[
          'stone crusher management software',
          'crusher management software India',
          'crusher plant ERP software',
          'stone crusher GST billing software',
          'crusher software price in India',
          'crusher weighbridge software',
          'crusher plant software',
        ]}
        schema={breadcrumbSchema}
      />
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
/>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-5 text-xs sm:text-sm text-white/70">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-white hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">Stone Crusher Management Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-white mb-4 sm:mb-6">
              Stone Crusher Management Software for India – Crusher Plant ERP with GST Billing
            </h1>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Still managing your crusher plant with registers, Excel sheets and manual records? CrusherBook is stone crusher
              management software that connects your weighbridge to billing, stock, party ledger and profit, so every ton that
              leaves your yard is recorded, billed and collected. Plans start at Rs 9,999 per year, in English and Hindi, on
              mobile and computer.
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

      {/* What is stone crusher management software */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>What Is Stone Crusher Management Software?</h2>
            <p className={sectionLead}>
              Stone crusher management software runs the daily operations of a crusher plant: weighbridge entries, sales billing,
              stock, production, party accounts and reports, all in one place. CrusherBook replaces manual registers and Excel
              sheets, which cuts billing errors and closes the gaps where money leaks between the gate and the ledger.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {whatIsSections.map(({ icon: Icon, title, text }) => (
              <div key={title} className={cardGradient}>
                <div className={iconBoxNavy}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Key Features of Crusher Plant ERP Software</h2>
            <p className={sectionLead}>
              Think of CrusherBook as crusher plant ERP software without the heavy setup. Here is what you get.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className={card}>
                <div className={iconBoxOrange}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for local needs */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Crusher Management Software India: Built for Local Needs</h2>
            <p className={sectionLead}>
              We built CrusherBook in Raipur, working closely with crusher owners, so it follows how plants in India actually run.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {localItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className={cardGradient}>
                <div className={iconBoxNavy}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Crusher Software Price in India</h2>
            <p className={sectionLead}>We list our prices openly, and there is no hidden setup fee.</p>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-4 text-center">CrusherBook plans (starting Rs 9,999/year)</h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Plan</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Price</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Employee logins</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Plants</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Key features</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {plans.map((plan) => (
                  <tr key={plan.name} className={plan.popular ? 'bg-orange-50/60' : ''}>
                    <th scope="row" className="p-3 sm:p-4 text-left font-bold text-brand-navy">{plan.name}</th>
                    <td className="p-3 sm:p-4 font-semibold text-brand-navy whitespace-nowrap">{plan.price}</td>
                    <td className="p-3 sm:p-4 text-center text-brand-slate">{plan.logins}</td>
                    <td className="p-3 sm:p-4 text-brand-slate">{plan.plants}</td>
                    <td className="p-3 sm:p-4 leading-relaxed text-brand-slate">{plan.features}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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

      {/* Problems */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Problems Crusher Owners Face Without Software</h2>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {problems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/60 to-white p-6 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              How CrusherBook Works: From Weighbridge to Invoice in 4 Steps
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
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>CrusherBook vs Excel/Tally vs Generic ERP</h2>
            <p className={sectionLead}>
              Excel and Tally cannot connect the weighbridge to the ledger, and generic ERP does not know what a boulder trip or a
              tare weight is.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">What you need</th>
                  {comparisonColumns.map((column, index) => (
                    <th
                      key={column}
                      scope="col"
                      className={`p-3 sm:p-4 text-center font-bold ${index === comparisonColumns.length - 1 ? 'text-brand-orange' : ''}`}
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
                      <td key={index} className={`p-3 sm:p-4 text-center ${index === 3 ? 'bg-orange-50/60' : ''}`}>
                        <ComparisonCell value={value} highlight={index === 3} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Who Uses It (Use Cases)</h2>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {useCases.map(({ icon: Icon, title, text }) => (
              <div key={title} className={cardGradient}>
                <div className={iconBoxOrange}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={sectionHeading}>Why Choose CrusherBook (Proof)</h2>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {proofItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className={card}>
                <div className={iconBoxNavy}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={cardTitle}>{title}</h3>
                <p className={cardText}>{text}</p>
              </div>
            ))}
          </div>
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
              Start Your Free Trial of Crusher Plant Software
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Try CrusherBook on your own slips for 14 days. Our team sets up your plant and moves your old data, and you decide
              after seeing your own numbers.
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

export default StoneCrusherManagementSoftware;