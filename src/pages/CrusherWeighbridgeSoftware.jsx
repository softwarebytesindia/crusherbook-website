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
  MessageCircle,
  ChartColumnBig,
  Building2,
  Plug,
  Camera,
  Printer,
  UserCog,
  Calculator,
  ShieldAlert,
  Timer,
  BadgeCheck,
  Replace,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_TRIAL_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20to%20start%20the%20free%20trial.`;
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20weighbridge%20software.`;
const WHATSAPP_INDICATOR_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20my%20weighbridge%20indicator%20make%20and%20model%20is%3A%20`;

const PAGE_PATH = '/crusher-weighbridge-software';
const PAGE_TITLE = 'Crusher Weighbridge Software India | Dharam Kanta & GST';
const PAGE_DESCRIPTION =
  'Weighbridge software for crushers: dharam kanta slips, GST invoice, per ton/CFT billing & WhatsApp alerts. From Rs 9,999/yr. Book a free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */


const faqSchemaJson = `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is weighbridge software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Weighbridge software records a vehicle's gross and tare weight at the weighbridge (dharam kanta), calculates the net weight, prints the slip and links the data to billing and stock. CrusherBook goes further for crusher plants by also updating the party ledger, so one weighment drives the whole record."
      }
    },
    {
      "@type": "Question",
      "name": "What is dharam kanta software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dharam kanta software is the common Indian name for weighbridge software. It records truck weights, prints weighment slips and generates bills. CrusherBook's version is built specifically for crusher plants, so it handles boulder, gitti and dust, per ton and per CFT billing, and the party khata as well."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of weighbridge software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CrusherBook starts at Rs 9,999 per year, with plans up to Rs 13,999 per year, and prices vary by features and logins. Weighbridge integration is on the Enterprise plan. The weighbridge hardware itself, including load cells, indicator and printer, is a separate cost, so always compare what each quote includes."
      }
    },
    {
      "@type": "Question",
      "name": "Can weighbridge software generate a GST invoice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook creates a GST invoice directly from the weighment, so you do not enter the weight a second time. It also supports credit and debit notes, tracks input and output GST, and exports GST-ready reports."
      }
    },
    {
      "@type": "Question",
      "name": "How does weighbridge slip software work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It takes the weight, saves the vehicle, party and material details, and creates the slip. The data then flows into billing, stock and the party ledger automatically. In CrusherBook, you can enter weights, read them from a slip photo (Advanced) or receive them from the weighbridge (Enterprise)."
      }
    },
    {
      "@type": "Question",
      "name": "Does it work with my existing weighbridge indicator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Possibly. Most weighbridge software works with indicators that send data through RS232 or USB, but compatibility depends on the brand and model. On the Enterprise plan, CrusherBook connects directly to the weighbridge. Send us your indicator's model and we will confirm before you buy."
      }
    },
    {
      "@type": "Question",
      "name": "Can I bill per ton and per CFT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook supports both per ton and per CFT billing, so you can bill the same material by weight or by volume. Rates are set party by party and material by material, which removes manual calculation and rate mistakes at the gate."
      }
    },
    {
      "@type": "Question",
      "name": "How do I prevent weighbridge fraud and tampering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use software with separate employee logins, role-based permissions and daily reports, so you control who can enter or view records and can check each day's weighments against the report. CrusherBook gives each employee their own login with permissions you control, and the Enterprise plan adds custom user roles."
      }
    },
    {
      "@type": "Question",
      "name": "Can I send weighbridge slips on WhatsApp?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can send bills, transaction updates and payment reminders to parties on WhatsApp, automatically on the Advanced plan. Pending balance notifications go out the same way, which saves printing and speeds up payments."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need internet to run weighbridge software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, you can keep working without internet. The CrusherBook mobile app supports sales entry, slip upload and daily reports offline, and your entries sync once you are back online. Plants with poor connectivity can also choose our standalone Offline Variant, a one-time lifetime plan with no recurring subscription."
      }
    }
  ]
}
`;


const whatIsSections = [
  {
    icon: Replace,
    title: 'Weighbridge software vs dharam kanta software: same thing, different name',
    text: 'Dharam kanta software is simply what plant owners in India call weighbridge software. Both terms refer to software that records truck weights, generates weighment slips and supports billing. Ours is built specifically for crusher plants, so it understands boulders, gitti, dust and per ton or per CFT rates.',
  },
  {
    icon: BookOpen,
    title: 'How it replaces manual slip books and Excel',
    text: "A slip book depends on handwriting, and Excel depends on someone typing the slip in later. CrusherBook captures the weighment once, then creates the sale, updates stock and posts to the party's ledger. Staff do not need to copy weight details from paper slips into spreadsheets, reducing manual data-entry errors.",
  },
];

const slipItems = [
  {
    icon: Scale,
    title: 'Gross, tare and net weight capture',
    text: 'Enter gross, tare and net weight, and the software keeps all three against the vehicle. If your weighbridge produces its own paper slip, upload a photo of the weighbridge slip on the Advanced plan, and AI extracts the date, vehicle number, gross weight and tare weight for review and confirmation.',
  },
  {
    icon: Truck,
    title: 'Vehicle number, party, material and rate',
    text: "Each slip carries the vehicle number, the party, the material and the rate, so billing happens from the same record. Vehicle records are maintained in one place, allowing you to review each truck's trip history.",
  },
  {
    icon: Printer,
    title: 'Printable slips and GST bills',
    text: 'Every weighment produces a slip you can print, with the vehicle, party, material and weights on it. The matching GST invoice and your daily reports are printable too, so the paper trail at the gate and in the office always agrees.',
  },
  {
    icon: UserCog,
    title: 'Role-based logins to protect your slips',
    text: 'Every employee works under their own login with controlled permissions, so billing staff can enter slips without accessing restricted pricing or ledger information. On the Enterprise plan, custom user roles let you decide exactly who can enter and who can view what.',
  },
];

const gstItems = [
  {
    icon: Receipt,
    title: 'Auto invoice from weighbridge slip',
    text: "Once the weighment is saved, you can bill from the same record: choose the party's rate, generate the GST invoice and send it, all in a few taps. There is no second entry and no waiting for the office to catch up.",
  },
  {
    icon: FileText,
    title: 'GST-ready bills, credit notes and reports',
    text: 'CrusherBook creates GST-compliant invoices, credit notes and debit notes using the applicable GST rates, tracks input and output GST, and exports GST-ready reports for filing.',
  },
  {
    icon: Calculator,
    title: 'Per ton and per CFT billing',
    text: "Bill the same material by weight or by volume at each party's own rate. This removes manual calculation and the rate disputes that follow.",
  },
];

const featureItems = [
  {
    icon: Plug,
    title: 'Weighbridge integration (Enterprise)',
    text: 'On the Enterprise plan, weights flow straight from your weighbridge into the slip, so every weighment becomes a sales or boulder entry without double work.',
  },
  {
    icon: Boxes,
    title: 'Live stock update for 10mm, 20mm, dust and GSB',
    text: 'Stock levels of boulders, aggregates, stone dust and sand are automatically reduced with each applicable sales transaction, and you can track each product and grade separately, such as 10mm, 20mm, dust and GSB.',
  },
  {
    icon: BookOpen,
    title: 'Party ledger and credit limit control',
    text: 'Every sale posts to a running Dr/Cr party ledger, so you see balances and payment history at a glance. Credit limits sit in the same ledger, next to pending amounts.',
  },
  {
    icon: ChartColumnBig,
    title: 'Vehicle-wise and trip-wise reports',
    text: "Get vehicle-wise, party-wise and material-wise sales, plus automatic daily and monthly reports. CrusherBook also remembers each vehicle's saved tare weight and tracks trips for incoming boulders and your own and hired trucks.",
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp bills, updates and reminders',
    text: 'Send bills, transaction updates, pending balance notifications and payment reminders to parties on WhatsApp, automatically on the Advanced plan.',
  },
  {
    icon: Building2,
    title: 'Multi-plant support',
    text: 'Manage every crusher plant from one login, with stock, sales and expenses for each plant and for all of them together (Enterprise).',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Rs 9,999 per year',
    logins: '1',
    features: 'Manual slip entry, sales and boulder slips, party ledger, stock',
  },
  {
    name: 'Advanced',
    price: 'Rs 11,999 per year',
    logins: '3',
    features: 'Everything in Basic, plus AI slip photo entry, automatic WhatsApp alerts and Excel export',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs 13,999 per year',
    logins: '10',
    features: 'Everything in Advanced, plus weighbridge integration and multi-crusher management',
  },
];

const pricingSections = [
  {
    title: 'What affects weighbridge software cost (plan, users, indicator setup)',
    text: 'Cost depends on the plan, the number of logins and how deeply the software connects to your weighbridge. Direct weighbridge integration is on the Enterprise plan. There is no hidden setup fee on any plan, and if your indicator setup is unusual, message us on WhatsApp before you buy.',
  },
  {
    title: 'Software cost vs hardware cost (load cells, indicator, printer, PC)',
    text: 'Software and hardware are two separate costs. The weighbridge itself, including load cells, the indicator, a printer and a PC, is bought separately. Our Rs 9,999 to Rs 13,999 per year covers the software, so ask any vendor exactly what their quote includes.',
  },
];

const steps = [
  {
    title: 'Vehicle enters.',
    text: 'The truck drives onto the weighbridge, and you open its entry with the vehicle number, party and material.',
  },
  {
    title: 'Gross weight.',
    text: 'The loaded weight is captured, typed in, read by AI from the slip photo (Advanced), or received directly from the weighbridge (Enterprise).',
  },
  {
    title: 'Tare weight.',
    text: 'The empty weight is recorded and the software calculates the net weight.',
  },
  {
    title: 'Slip and invoice generated.',
    text: 'The slip is saved and you create the GST invoice from the same entry. Stock and the party ledger update by themselves.',
  },
];

const comparisonColumns = ['Standalone weighbridge software', 'Excel / Tally', 'CrusherBook'];

const comparisonRows = [
  { label: 'Weighment captured at the kanta', values: ['Yes', 'No', 'Yes'] },
  { label: 'Slip to GST invoice in one step', values: ['Often separate', 'No', 'Yes'] },
  { label: 'Stock updates by itself', values: ['Rarely', 'No', 'Yes'] },
  { label: 'Party ledger updates by itself', values: ['Rarely', 'Tally yes, Excel no', 'Yes'] },
  { label: 'Per ton and CFT billing', values: ['Varies', 'Manual', 'Built in'] },
  { label: 'AI reading of slip photos (Advanced)', values: ['No', 'No', 'Yes'] },
  { label: 'WhatsApp bills and reminders (Advanced)', values: ['No', 'No', 'Yes'] },
  { label: 'Built for crusher plants', values: ['Partly', 'No', 'Yes'] },
];

const benefits = [
  {
    icon: ShieldAlert,
    title: 'Stop weight manipulation and leakage',
    text: 'When weights are noted by hand, they can be changed or missed, and you find out late. In CrusherBook every weighment is recorded against a vehicle, a party and a material when it happens, and role-based logins control who can enter or view records.',
  },
  {
    icon: Timer,
    title: 'Faster truck turnaround',
    text: 'Trucks should not wait while someone retypes a slip. With the weighment captured once and the invoice created from the same entry, there is less typing at the gate and a shorter queue.',
  },
  {
    icon: BadgeCheck,
    title: 'Accurate billing and fewer disputes',
    text: 'The slip, the rate and the bill all come from one record, so the numbers match. When a party questions a quantity, you open the entry and show it, instead of searching through a register.',
  },
];

const faqItems = [
    {
      "@type": "Question",
      "name": "What is weighbridge software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Weighbridge software records a vehicle's gross and tare weight at the weighbridge (dharam kanta), calculates the net weight, prints the slip and links the data to billing and stock. CrusherBook goes further for crusher plants by also updating the party ledger, so one weighment drives the whole record."
      }
    },
    {
      "@type": "Question",
      "name": "What is dharam kanta software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dharam kanta software is the common Indian name for weighbridge software. It records truck weights, prints weighment slips and generates bills. CrusherBook's version is built specifically for crusher plants, so it handles boulder, gitti and dust, per ton and per CFT billing, and the party khata as well."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of weighbridge software in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CrusherBook starts at Rs 9,999 per year, with plans up to Rs 13,999 per year, and prices vary by features and logins. Weighbridge integration is on the Enterprise plan. The weighbridge hardware itself, including load cells, indicator and printer, is a separate cost, so always compare what each quote includes."
      }
    },
    {
      "@type": "Question",
      "name": "Can weighbridge software generate a GST invoice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook creates a GST invoice directly from the weighment, so you do not enter the weight a second time. It also supports credit and debit notes, tracks input and output GST, and exports GST-ready reports."
      }
    },
    {
      "@type": "Question",
      "name": "How does weighbridge slip software work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It takes the weight, saves the vehicle, party and material details, and creates the slip. The data then flows into billing, stock and the party ledger automatically. In CrusherBook, you can enter weights, read them from a slip photo (Advanced) or receive them from the weighbridge (Enterprise)."
      }
    },
    {
      "@type": "Question",
      "name": "Does it work with my existing weighbridge indicator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Possibly. Most weighbridge software works with indicators that send data through RS232 or USB, but compatibility depends on the brand and model. On the Enterprise plan, CrusherBook connects directly to the weighbridge. Send us your indicator's model and we will confirm before you buy."
      }
    },
    {
      "@type": "Question",
      "name": "Can I bill per ton and per CFT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. CrusherBook supports both per ton and per CFT billing, so you can bill the same material by weight or by volume. Rates are set party by party and material by material, which removes manual calculation and rate mistakes at the gate."
      }
    },
    {
      "@type": "Question",
      "name": "How do I prevent weighbridge fraud and tampering?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use software with separate employee logins, role-based permissions and daily reports, so you control who can enter or view records and can check each day's weighments against the report. CrusherBook gives each employee their own login with permissions you control, and the Enterprise plan adds custom user roles."
      }
    },
    {
      "@type": "Question",
      "name": "Can I send weighbridge slips on WhatsApp?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can send bills, transaction updates and payment reminders to parties on WhatsApp, automatically on the Advanced plan. Pending balance notifications go out the same way, which saves printing and speeds up payments."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need internet to run weighbridge software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, you can keep working without internet. The CrusherBook mobile app supports sales entry, slip upload and daily reports offline, and your entries sync once you are back online. Plants with poor connectivity can also choose our standalone Offline Variant, a one-time lifetime plan with no recurring subscription."
      }
    }
  ]
  ;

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
    { '@type': 'ListItem', position: 2, name: 'Crusher Weighbridge Software', item: `https://crusherbook.com${PAGE_PATH}` },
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

// "Yes" / "No" get a mark beside the word; other answers ("Manual", "Rarely") are shown as written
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

const CrusherWeighbridgeSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleTrialSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want to start the free trial of the weighbridge software.',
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
          'crusher weighbridge software',
          'dharam kanta software',
          'weighbridge software India',
          'weighbridge software with GST invoice',
          'weighbridge slip software',
          'weighbridge software price in India',
          'stone crusher management software',
        ]}
        schema={breadcrumbSchema}
      />
      {/* FAQ structured data, rendered directly so it does not depend on the Seo component */}
      <JsonLd data={buildFaqSchema(faqItems)} />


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
              <li aria-current="page" className="text-white">Crusher Weighbridge Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-white mb-4 sm:mb-6">
              Crusher Weighbridge Software (Dharam Kanta Software) with GST Invoice
            </h1>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">
              Every truck leaving your plant passes through the weighbridge, making accurate weight recording essential for your
              business. CrusherBook is crusher weighbridge software that turns each weighment into a slip, a GST invoice, a stock
              update and a party ledger entry, without entering the same information again. Plans start at Rs 9,999 per year, in
              English and Hindi.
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
            title="What Is Crusher Weighbridge Software?"
            lead="Crusher weighbridge software records a vehicle's gross and tare weight, calculates the net weight, generates the weighment slip and transfers the recorded data to billing, stock records and the party ledger. Without it, the weight on your kanta parchi and the figure in your books are two separate things, and the gap between them is where leakage lives."
          />
          <CardGrid items={whatIsSections} gridClass="md:grid-cols-2" cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {/* Slip contents */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Weighbridge Slip Software: What Your Slip Includes"
            lead="A good slip answers every question that comes up later about a truck. Here is what ours holds."
          />
          <CardGrid items={slipItems} gridClass="md:grid-cols-2" cardClass={card} iconClass={iconBoxOrange} />
        </div>
      </section>

      {/* GST invoice */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Weighbridge Software with GST Invoice"
            lead="A slip that cannot become a bill is only half the job. We connect the two."
          />
          <CardGrid items={gstItems} gridClass="md:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {/* Key features */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Key Features of Crusher Dharam Kanta Software"
            lead="These features sit inside our complete stone crusher management software, so your weighbridge never works in isolation."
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

      {/* Pricing */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="Weighbridge Software Price in India"
            lead="Our pricing is transparent, with no hidden setup fees."
          />

          <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-4 text-center">CrusherBook pricing (from Rs 9,999/yr)</h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Plan</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Price</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Employee logins</th>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">Weighbridge features</th>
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

          <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
            {pricingSections.map(({ title, text }) => (
              <div key={title} className={cardGradient}>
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
              How Crusher Weighbridge Software Works (4 Steps)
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

      {/* Compatible indicators */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className={sectionHeading}>Compatible Weighbridge Indicators and Hardware</h2>
            <p className={sectionLead}>
              On the Enterprise plan, CrusherBook connects to your weighbridge, so weights flow straight into the slip instead of
              being typed by hand. Compatibility depends on your indicator's brand and model.
            </p>
            <div className="mt-6 rounded-2xl border border-brand-orange/30 bg-gradient-to-br from-orange-50 via-white to-white p-5 sm:p-6">
              <p className="text-sm sm:text-base md:text-lg font-semibold text-brand-navy">
                Not sure about your indicator? Send us its make and model on WhatsApp and we will tell you before you buy.
              </p>
              <div className="mt-4">
                <a href={WHATSAPP_INDICATOR_URL} target="_blank" rel="noreferrer" className={primaryButton}>
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Indicator Model</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-gray-50 px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro
            title="CrusherBook vs Standalone Weighbridge Software vs Excel/Tally"
            lead="Standalone weighbridge programs stop at the slip, and Excel or Tally start after it. CrusherBook covers the whole chain."
          />
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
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

      {/* Benefits */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro title="Benefits for Crusher Owners" />
          <CardGrid items={benefits} gridClass="md:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxNavy} />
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
              Start Your Free Trial of Weighbridge Software for Your Crusher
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

export default CrusherWeighbridgeSoftware;