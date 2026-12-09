import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Receipt,
  FileText,
  MessageCircle,
  ChartColumnBig,
  Fuel,
  Users,
  ArrowRightLeft,
  Shuffle,
  WifiOff,
  ClipboardList,
  Layers,
  Gauge,
  Smartphone,
  Building2,
  Scale,
  Search,
  Mountain,
  TrendingUp,
  Languages,
  MapPin,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20plant%20production%20tracking%20software.`;

const PAGE_PATH = '/crusher-plant-production-tracking-software';
const PAGE_TITLE = 'Crusher Production Tracking Software India | CrusherBook';
const PAGE_DESCRIPTION =
  'Track daily crusher output, shift-wise production, stock and wastage in one system. Crusher plant production software for India. Book a free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroTitle = 'Crusher Plant Production Tracking Software – Daily Output, Shift Reports & Stock Control';
const heroText =
  'Crusher plant production tracking software records what your plant produces each day by product, and compares it with boulders fed, stock and dispatch. CrusherBook does this from the weighbridge onwards, so owners see output, stock and profit in automatic daily reports on mobile, in English and Hindi.';

const introItems = [
  {
    icon: ClipboardList,
    title: 'What Is Crusher Plant Production Tracking Software?',
    text: 'Crusher plant production tracking software records what the plant produces by product and day, and compares it with stock and dispatch, so owners see output and profit without manual registers.',
  },
  {
    icon: Shuffle,
    title: 'Why Excel and Registers Fail in Crusher Plants',
    text: 'Registers hold what someone remembered to write, and Excel holds what someone remembered to type. Neither joins boulders in, gitti out, diesel and dispatch, so the gaps between them quietly drain your margin month after month.',
  },
  {
    icon: Users,
    title: 'Who Needs It: Owners, Plant Managers and Shift Supervisors',
    text: "Owners who live in another city, plant managers answerable for every ton, and supervisors running the floor all need one shared record, so nobody ever argues from memory about yesterday's real output or tomorrow's planned dispatch.",
  },
];

const contentSections = [
  {
    title: 'Daily Output Tracking for Crusher Plants',
    lead: 'Production output is one of the most important figures for crusher plant owners, but it is not always available on time. CrusherBook helps automate production recording and daily output reporting using the entries recorded in the system.',
    items: [
      {
        icon: Layers,
        title: 'Product-Wise Output: 10mm, 20mm, Dust and GSB',
        text: 'Log what the plant produced by product and grade, such as 10mm, 20mm, dust and GSB, so the stock on your phone always matches the stock in your actual yard.',
      },
      {
        icon: ArrowRightLeft,
        title: 'Input vs Output: Boulders In, Aggregates Out',
        text: 'Boulder trips from your mine or suppliers go in, gitti comes out, and every movement is logged, so you see exactly how much of the feed became sellable product today.',
      },
      {
        icon: Gauge,
        title: 'Machine Meter Readings and Running Hours',
        text: 'Enter machine and vehicle meter readings every day, so running hours sit beside output and diesel, and a machine that burns more fuel than it produces stands out very quickly.',
      },
    ],
  },
  {
    title: 'Daily and Monthly Production Reports',
    lead: 'Your numbers should arrive without anyone preparing them.',
    items: [
      {
        icon: FileText,
        title: 'Daily Production Report',
        text: "Each evening, CrusherBook builds an automatic report of the day's production, dispatch, stock and profit, so you read the plant's result before leaving the plant, not weeks later.",
      },
      {
        icon: ChartColumnBig,
        title: 'Monthly Production Report',
        text: 'At month-end you get an automatic monthly report built from the same daily entries, so each monthly figure is the sum of real working days, never a guess.',
      },
      {
        icon: Receipt,
        title: 'Sales by Product, Party and Vehicle',
        text: "Party-wise, material-wise and vehicle-wise sales reports show where each day's production went, so output, dispatch and billing can be compared side by side on one screen every day.",
      },
    ],
  },
  {
    title: 'Real-Time Crusher Production Monitoring',
    lead: 'A plant you cannot see from your phone is hard to manage from another city.',
    items: [
      {
        icon: Smartphone,
        title: 'Live Owner Dashboard on Mobile',
        text: 'Open the CrusherBook mobile app for sales, stock and daily reports wherever you are, so you know exactly where the plant stands without phoning the site or driving there yourself.',
      },
      {
        icon: WifiOff,
        title: 'Offline Entry for Weak-Signal Quarry Sites',
        text: 'Slips and daily reports keep working offline when the quarry signal drops, and entries sync once you are back online, so weak connectivity never quietly leaves gaps in your records.',
      },
      {
        icon: Building2,
        title: 'Multi-Plant View from One Account',
        text: 'On the Enterprise plan, one login shows separate and combined stock, sales and expense reports for every plant, so comparing your sites takes one screen instead of many phone calls.',
      },
    ],
  },
  {
    title: 'Production, Dispatch and Stock Reconciliation',
    lead: 'Output means little unless it matches what left your gate.',
    items: [
      {
        icon: Scale,
        title: 'How Production Links to Weighbridge Dispatch',
        text: 'Every weighbridge entry reduces stock as soon as a truck is billed, while boulder trips and production add to it, so output, dispatch and stock are read from one record that nobody ever retypes.',
      },
      {
        icon: Search,
        title: 'Catching Stock Shortages and Leakage Early',
        text: 'Because stock moves with every weighment, any gap between what the yard should hold and what you actually see becomes visible quickly, while you can still easily trace which truck or load caused it.',
      },
    ],
  },
  {
    title: 'Cost and Efficiency Tracking',
    lead: 'Tons are only half the story. The other half is what each ton cost you.',
    items: [
      {
        icon: Mountain,
        title: 'Boulder In, Gitti Out: The Numbers Behind Yield',
        text: 'Because boulders in and gitti out are recorded, you have the two figures needed to work out yield and recovery, and can compare days and months using the same entries.',
      },
      {
        icon: Fuel,
        title: 'Diesel Consumption and Daily Expenses',
        text: "Track diesel consumption beside machine and vehicle meter readings, and record labour, blasting and repair costs daily, so you see exactly what your plant's output really costs to produce today.",
      },
      {
        icon: TrendingUp,
        title: 'Daily Profit and Loss',
        text: 'Sales less boulder, diesel, hire, salary and expenses give the profit of the day, so you judge the plant in rupees instead of impressions, and catch a bad day early.',
      },
    ],
  },
];

const featuresTitle = 'Key Features at a Glance';
const featuresLead =
  'Each feature below sits inside our complete stone crusher management software, alongside weighbridge, billing and accounting.';
const featureItems = [
  { label: 'Output', text: 'boulder in, gitti out and production reports' },
  { label: 'Stock', text: 'boulders, aggregate, dust and sand in real-time' },
  { label: 'Diesel', text: 'consumption tracking with machine and vehicle readings' },
  { label: 'Reports', text: 'automatic daily and monthly production and profit' },
  { label: 'Mobile', text: 'sales, stock and daily reports, even offline' },
  { label: 'Plants', text: 'separate and combined reports across crushers (Enterprise)' },
];

const stepsTitle = 'How Crusher Production Tracking Works (4 Steps)';
const steps = [
  {
    title: 'Record input and output.',
    text: "Log boulder trips in and the day's production out, with machine meter readings and diesel, from the app or a computer.",
  },
  {
    title: 'Stock updates.',
    text: 'Boulder stock falls and product stock rises automatically, so the yard figure on your phone is the real figure for today, not yesterday.',
  },
  {
    title: 'Weighbridge dispatch.',
    text: 'When a truck is billed, the corresponding weighbridge dispatch reduces the available stock automatically.',
  },
  {
    title: 'Review the gaps.',
    text: 'Open the daily production, sales and profit report before leaving, and compare output, dispatch and stock to find any gap worth checking.',
  },
];

const comparisonTitle = 'Manual Tracking vs CrusherBook Production Software';
const comparisonLead = 'Registers and Excel record the plant after the fact. We record it as it happens.';
const comparisonFirstColumn = 'What you need';
const comparisonColumns = ['Register and Excel', 'CrusherBook'];
const comparisonRows = [
  { label: 'Boulder in and gitti out together', values: ['Written separately', 'Tracked together'] },
  { label: 'Stock after every dispatch', values: ['Counted by hand', 'Updates automatically'] },
  { label: 'Diesel and machine readings', values: ['Loose notes', 'Logged daily'] },
  { label: 'Daily production and profit report', values: ['Built manually', 'Automatic'] },
  { label: 'Owner view from a phone', values: ['Not possible', 'Mobile app, offline support'] },
  { label: 'Several plants in one view', values: ['Separate files', 'Enterprise plan'] },
  { label: 'Built for crusher plants', values: ['No', 'Yes'] },
];

const indiaTitle = 'Production Tracking India: Built for Local Crusher Plants';
const indiaLead = 'We build for plants like yours, not for generic factories.';
const indiaItems = [
  {
    icon: Languages,
    title: 'Hindi and English Interface',
    text: 'CrusherBook works in Hindi and English, so your munshi, supervisor and accountant each use the language they know best, and nobody ever struggles with unfamiliar software.',
  },
  {
    icon: MapPin,
    title: 'Built in Raipur with Crusher Owners',
    text: 'SoftwareBytes in Raipur builds CrusherBook closely alongside crusher owners, so features follow how plants truly run, from boulder trips to dispatch, not software adapted from abroad.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Access for Owners Across Cities',
    text: 'Owners in different cities check sales, stock and daily reports on the mobile app, with offline support for quarry sites where the signal comes and goes.',
  },
];

const faqItems = [
  {
    question: 'What is crusher plant production tracking software?',
    answer: 'Crusher plant production tracking software records what a plant produces by product and day, and compares it with stock and dispatch. CrusherBook tracks boulders in, gitti out, diesel and machine readings, then shows owners output and profit in automatic daily reports, without any handwritten registers or Excel sheets to maintain.',
  },
  {
    question: 'How do I track daily output in a stone crusher plant?',
    answer: 'Record the boulders that came in and the product that went out each single day, then compare both with stock and dispatch. CrusherBook does this automatically: boulder trips add to input, production and weighbridge dispatch update stock, and the daily report shows any gap you need to check, right away.',
  },
  {
    question: 'What does a daily production report show?',
    answer: "A daily production report shows what the plant produced, dispatched and held in stock that day, along with its costs and net profit. CrusherBook creates it automatically from your entries, with party-wise, material-wise and vehicle-wise sales, so you read the day's real result before leaving the plant, not days later.",
  },
  {
    question: 'Can I monitor my crusher plant production in real time?',
    answer: 'Yes. Owners can open the CrusherBook mobile app to see sales, stock and daily reports from anywhere, as entries are saved at the plant. Slip entry and reports also work offline for sites with weak signal, and your entries sync once you are back online, so nothing is ever lost.',
  },
  {
    question: 'How is production linked to stock and dispatch?',
    answer: 'Production and boulder trips add to stock, and each weighbridge dispatch reduces it automatically when the truck is billed. Because every movement sits in one record, any gap between what the yard should hold and what you actually see becomes visible quickly, so you can check for leakage or errors.',
  },
  {
    question: 'How do I calculate crusher plant yield and recovery?',
    answer: 'Divide total saleable output by the input quantity and multiply by 100. Tracking this every day shows whether your plant is losing material to dust, wastage or errors. CrusherBook records boulders in and gitti out, so you have both numbers ready for the calculation each day, without searching old registers.',
  },
  {
    question: 'Can I track diesel and electricity cost per ton?',
    answer: "Yes, you can track diesel. CrusherBook records diesel consumption, machine and vehicle meter readings, and daily expenses such as labour, blasting and repairs, and your daily profit shows how each cost affects the plant's margin, so you can spot a machine that burns too much fuel and act on it.",
  },
  {
    question: 'Does it work for multiple crusher plants?',
    answer: "Yes. The Enterprise plan lets you manage several crusher plants from one login, with separate and combined stock, sales and expense reports for each plant and for the whole group. Each plant's data stays separate, so owners compare sites on one single screen instead of phoning every single plant manager.",
  },
  {
    question: 'What is the price of crusher production tracking software in India?',
    answer: 'CrusherBook costs from ₹9,999 per year, with three plans up to Rs 13,999 per year. Prices vary by features, logins and plants, and there is no hidden setup fee. Production reports, boulder and stock tracking and diesel tracking are part of the software. Start with a free trial today.',
  },
  {
    question: 'Does it connect with billing and the weighbridge?',
    answer: 'Yes. In CrusherBook, each weighbridge dispatch reduces stock automatically and flows into the sales slip, GST invoice and party ledger, so production, sales and accounts match. On the Enterprise plan, weights come straight from the weighbridge itself, and on Advanced you can photograph the slip and let AI read it.',
  },
];

const ctaTitle = 'Start Your Free Trial of Crusher Production Tracking Software';
const ctaText =
  'Try CrusherBook on your own plant for 14 days. Our team sets it up and moves your old data, and you decide after seeing your own production figures.';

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
    { '@type': 'ListItem', position: 2, name: 'Crusher Plant Production Tracking Software', item: `https://crusherbook.com${PAGE_PATH}` },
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
const iconBoxOrange = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange mb-4';
const iconBoxNavy = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy mb-4';
const cardTitle = 'text-lg font-bold text-brand-navy mb-2';
const cardText = 'text-sm sm:text-base leading-relaxed text-brand-slate';
const darkHeading = 'mb-2 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-[1.75rem]';
const inputClass = 'w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm sm:text-base text-white placeholder-white/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40';

// "Yes" / "No" get a mark beside the word; other answers are shown as written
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

// A grid of icon cards (headingAs lets a section without its own heading use h2 on the cards)
const CardGrid = ({ items, gridClass, cardClass, iconClass, headingAs: Heading = 'h3' }) => (
  <div className={`grid gap-4 sm:gap-5 ${gridClass}`}>
    {items.map(({ icon: Icon, title, text }) => (
      <div key={title} className={cardClass}>
        <div className={iconClass}>
          <Icon className="h-5 w-5" />
        </div>
        <Heading className={cardTitle}>{title}</Heading>
        <p className={cardText}>{text}</p>
      </div>
    ))}
  </div>
);

const gridFor = (count) => (count === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3');

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const CrusherProductionTrackingSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleTrialSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want to start the free trial of the crusher plant production tracking software.',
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
          'crusher plant production tracking software',
          'crusher production tracking software',
          'stone crusher production software',
          'crusher daily output report',
          'crusher stock control software',
          'stone crusher management software',
        ]}
        schema={breadcrumbSchema}
      />
      {/* FAQ structured data, rendered directly so it does not depend on the Seo component */}
      <JsonLd data={buildFaqSchema(faqItems)} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-orange-50/70 via-white to-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-4 text-xs sm:text-sm text-brand-slate">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-brand-orange hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-brand-navy">Crusher Plant Production Tracking Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-brand-navy mb-4 sm:mb-6">
              {heroTitle}
            </h1>
            <p className={sectionLead}>{heroText}</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href="#free-trial" className={primaryButton}>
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

      {/* What is / why fail / who needs */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <CardGrid items={introItems} gridClass="md:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxNavy} headingAs="h2" />
        </div>
      </section>

      {/* Main content sections (alternating background, same as the other pages) */}
      {contentSections.map((section, index) => {
        const gray = index % 2 === 0;
        return (
          <section key={section.title} className={`${gray ? 'bg-gray-50' : 'bg-white'} px-4 py-10 sm:py-12 lg:py-16`}>
            <div className={container}>
              <SectionIntro title={section.title} lead={section.lead} />
              <CardGrid
                items={section.items}
                gridClass={gridFor(section.items.length)}
                cardClass={gray ? card : cardGradient}
                iconClass={gray ? iconBoxOrange : iconBoxNavy}
              />
            </div>
          </section>
        );
      })}

      {/* Key features */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro title={featuresTitle} lead={featuresLead} />
          <ul className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featureItems.map(({ label, text }) => (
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

      {/* Steps */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              {stepsTitle}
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
          <SectionIntro title={comparisonTitle} lead={comparisonLead} />
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">{comparisonFirstColumn}</th>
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

      {/* India */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className={container}>
          <SectionIntro title={indiaTitle} lead={indiaLead} />
          <CardGrid items={indiaItems} gridClass="md:grid-cols-3" cardClass={cardGradient} iconClass={iconBoxNavy} />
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
                      <span className="text-base sm:text-lg font-bold text-brand-navy">{`Q${index + 1}. ${item.question}`}</span>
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
      <section id="free-trial" className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              {ctaTitle}
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">{ctaText}</p>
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

export default CrusherProductionTrackingSoftware;