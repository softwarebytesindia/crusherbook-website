import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Receipt,
  BookOpen,
  Truck,
  MessageCircle,
  UserCog,
  Calculator,
  Wallet,
  Users,
  Landmark,
  ShieldCheck,
  Clock3,
  Shuffle,
  ClipboardList,
  CalendarDays,
  Smartphone,
  Languages,
  Layers,
  Gauge,
  Scale,
  Mountain,
  Search,
  MapPin,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20quarry%20management%20software.`;

const PAGE_PATH = '/quarry-management-software';
const PAGE_TITLE = 'Quarry Management Software India | Royalty & Dispatch';
const PAGE_DESCRIPTION =
  'Quarry software for India: track dispatch, royalty, permits and transit pass records, weighbridge slips and party billing. Book a free demo today.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroTitle = 'Quarry Management Software in India – Dispatch, Royalty & Permit';
const heroText =
  'Dispatch, stock, royalty and sales data can all be followed from point of loading through to the customer. We then integrate this with the billing and accounts function. As a result, you will be able to ascertain the details of all material leaving the site, sold to whom and remaining in your stock.';

const introItems = [
  {
    icon: ClipboardList,
    title: 'Overview of Quarry Management Software',
    text: 'So, a lorry departs loaded with rock. The next will queue at the weighbridge. The munshi will note down the relevant load info; the finance team will want to raise an invoice. How do we tie all of this together?',
  },
  {
    icon: Shuffle,
    title: 'Limitations of Quarry Registers and Spreadsheets',
    text: 'It only takes one lost note or page to create a discrepancy. E.g. if the dispatch book indicates 42 loads but accounts has only 41, which should you rely on? Trace the vehicle, material type, recipient and volume.',
  },
  {
    icon: Users,
    title: 'Applicable to Quarry Leaseholders, Site Managers and Finance',
    text: "All of the above parties require visibility of some or all of these areas. They each want the relevant subset of information, but without seeing others' confidential accounts.",
  },
];

const contentSections = [
  {
    title: 'Quarry Dispatch Software',
    lead: 'Recording the load details on separate registers and cross-referencing to generate a list of dispatches is unnecessary. Once a vehicle has been weighed and the material and sale noted, we can report on any or all of the above.',
    items: [
      {
        icon: Truck,
        title: 'Dispatch Tracking by Vehicle and Weighbridge',
        text: 'Easily identify a specific dispatch by noting the relevant vehicle. You can also note the material and sale against it. Basic will allow free-form key-in; we offer direct integration with the weighbridge as part of Enterprise.',
      },
      {
        icon: Layers,
        title: 'Dispatch Tracked by Material Type (Rock, Aggregate, Sand etc.)',
        text: 'As discussed above, not all vehicles will carry (or sell at) the same material. By maintaining the material types separately, you can readily identify high volumes being removed from stock, and where material is building up.',
      },
      {
        icon: Receipt,
        title: 'Dispatch and Sales Challan per Customer',
        text: 'You may need to query the details of a dispatch made to a customer in the past day(s). We allow you to view the relevant dispatch and provide a sales challan or bill. Where required, a Government-format transit challan can continue to be raised via the appropriate channel.',
      },
      {
        icon: CalendarDays,
        title: 'View Dispatch for Day, Month or Specific Period',
        text: 'Before signing off for the day, or perhaps reviewing a prior month, you can view the dispatch history by vehicle, material and sale. Again, there is no requirement to perform an end-of-period tally of the dispatch register.',
      },
    ],
  },
  {
    title: 'Quarry Royalty Management Software',
    lead: 'Determining the correct royalty to pay to the Mining Department based on a given load(s) of material can prove difficult and error-prone. There are various factors that can impact the figure. Our software will facilitate this by allowing you to define the royalty and apply it to the relevant dispatch(es).',
    items: [
      {
        icon: Calculator,
        title: 'Define Royalty per Material and Volume',
        text: 'Once you have defined the royalty rate for your material(s), we will capture the volume of each dispatch and determine the associated royalty. Please note that it is your responsibility to ensure that the royalty rate(s) applied are valid.',
      },
      {
        icon: Wallet,
        title: 'Monitor Royalty Payable and Receipts',
        text: 'CrusherBook will display the total royalty due from the recorded dispatches. You should reconcile these against actual payments received and confirm via the Government portal. Note that the former does not confirm receipt of the royalty by the authorities.',
      },
      {
        icon: Landmark,
        title: 'Facilitate Mining Department Queries',
        text: 'In the event that the Mining Department seeks clarification over any dispatches, having the data consolidated in one place will aid your ability to respond. You will of course want to retain copies of the royalty payments, quarry permits, transit challans etc.',
      },
    ],
  },
  {
    title: 'Quarry Permit Management Software',
    lead: 'Once you have satisfied yourself that you are compliant with respect to your quarry permits, it is simply a matter of ensuring the volume of dispatches aligns.',
    items: [
      {
        icon: ShieldCheck,
        title: 'Reconcile Quarry, Transit and Permit Information',
        text: "Ensure that you have the current version of your quarry's permitted status and transit pass(es) readily accessible to compare with the volumes of dispatches shown by CrusherBook. Clearly, you will need to manage these records via the Government systems.",
      },
      {
        icon: Gauge,
        title: 'Monitor Permitted Volume of Dispatches',
        text: "Depending on the nature of your quarry's permit, you may be entitled to dispatch a certain volume of material. Compare this to the cumulative volumes shown on CrusherBook. Note that we do not provide a countdown to the permitted balance.",
      },
      {
        icon: Clock3,
        title: 'Reminders of Upcoming Permit and Lease Renewals',
        text: "Of course, you don't want your site to cease operation due to lapsed permits! As mentioned above, ensure that your normal reminder process is in place and refer to the dispatch reports when compiling the requisite supporting data. We do not currently provide notifications.",
      },
    ],
  },
  {
    title: 'Direct Integration with Weighbridge',
    lead: "Having the weighbridge data fall into a 'black box' is not helpful. While Basic provides the option to key the data in, we will provide photo-based AI-assisted capture from slips (Advanced) or direct integration (Enterprise). During your free demo, we can test this with your equipment.",
    items: [
      {
        icon: Scale,
        title: 'Load and Tare Weights to Derive Net Weight',
        text: 'As the weighing process will yield a gross and then tare, we can use these to derive the net weight of material being transacted. With direct weighbridge integration, we can further illustrate this.',
      },
      {
        icon: UserCog,
        title: 'Generate Slips and Control Employee Visibility',
        text: 'You will wish to print slips and/or bills corresponding to the sales. You can allocate your munshi(s) with an Employee access to perform their day-to-day functions, while preventing exposure to e.g. material prices, customer balances etc. Note that this does not constitute a robust audit trail.',
      },
    ],
  },
  {
    title: 'Issue Bills, Manage Ledgers and Record GST',
    lead: 'As with any sale, a bill must be raised. We therefore link the sales, bills and ledgers. Where goods have been returned, you can record this and adjust the relevant stock and balance.',
    items: [
      {
        icon: Receipt,
        title: 'Per Ton and Per CFT Billing',
        text: 'Selling boulders by the ton or aggregates by CFT? Different materials often need different billing rates. With CrusherBook, you can record material quantities, set rates and prepare sales bills without calculating every load by hand. We support weight-based billing, and our team can help you check the setup for CFT-based sales during your free demo.',
      },
      {
        icon: BookOpen,
        title: 'Raising GST-compliant Bills and Parties Ledger',
        text: 'Applicable material-specific GST will be applied when generating bills. You can similarly monitor the GST paid on purchases and due from sales. The Debit/Credit Parties screen will show the activity and balance for each. Sale Returns can again be used to amend the stock and party position.',
      },
    ],
  },
  {
    title: 'Manage Quarry Stock and Production Levels',
    lead: 'At some point during the week, you will be aware of the approximate volume of material extracted. However, what volumes have been passed to the Crusher, dispatched and theoretically remain in the quarry?',
    items: [
      {
        icon: Mountain,
        title: 'Boulders Extracted and Processed/Dispatched',
        text: 'You can easily compare the volume of boulders taken from the ground, crushed and dispatched. While there may be no obvious reason for any shortfall, you will at least be in a position to investigate.',
      },
      {
        icon: Search,
        title: 'Compare Recorded Stock with Physical Count',
        text: 'Alternatively, you can view the running balances of each of your stockpiles. Should you find a variance, you can review the relevant inbound and outbound activity.',
      },
    ],
  },
  {
    title: 'Quarry Management Software to suit Indian States',
    lead: 'As outlined previously, the various requirements for quarry royalties, permits and transits differ across states. CrusherBook helps manage commercial records, while users remain responsible for meeting the requirements of their local mining authorities.',
    items: [
      {
        icon: MapPin,
        title: 'Accommodate Indian State Requirements',
        text: 'Define the relevant royalty and reference the dispatch volumes against the applicable permits and transits. Of course, you will still need to interact with the Government portals and issue any additional required documentation.',
      },
      {
        icon: Languages,
        title: 'Available in Hindi and English',
        text: 'It is likely that your munshis will be more comfortable entering data in Hindi, whereas your finance staff may operate in English. Therefore, we have enabled both languages within the platform.',
      },
      {
        icon: Smartphone,
        title: 'Check Activity and Key-in Data via Mobile',
        text: 'Instead of relying on others to photograph the register, you can view the site\'s progress from your smartphone. Furthermore, you can key-in slips while away from the office. We also allow you to consolidate multiple crushers and quarries under Enterprise.',
      },
    ],
  },
];

const stepsTitle = 'Using CrusherBook for your Quarry (in 4 simple steps)';
const stepsLead = 'Firstly, we will take note of the materials, vehicles and parties currently operating at your site.';
const steps = [
  {
    title: 'Populate materials, parties and royalty.',
    text: "You can begin adding the materials, sales parties and royalty rates. Don't forget to file your approved lease, quarry and transit documents.",
  },
  {
    title: 'Key-in Weighbridge and Dispatch data.',
    text: 'This can be done manually, or using the direct integration (Enterprise). Note the vehicle, material, net weight and sale.',
  },
  {
    title: 'Post the royalty and issue bill.',
    text: "Confirm the royalty arising from the dispatch and generate the bill (with GST). Update the customer's balance.",
  },
  {
    title: 'Monitor key performance metrics.',
    text: 'View the dispatch, stock, royalty and P&L reports. (Advanced will additionally trigger WhatsApp reminders of any positive balances).',
  },
];

const comparisonTitle = 'Summary of benefits of CrusherBook vs current practice';
const comparisonFirstColumn = 'Task';
const comparisonColumns = ['Current Practice', 'Using CrusherBook'];
const comparisonRows = [
  { label: 'Trucks dispatched', values: ['Data dispersed throughout multiple registers', 'Consolidated per vehicle'] },
  { label: 'Sales of material', values: ['Volumes aggregated', 'Consolidated per material and party'] },
  { label: 'Royalty due', values: ['Computed from individual dispatch volumes', 'Volume, rate and royalty computed per dispatch'] },
  { label: 'Weighbridge', values: ['Key slip data into register', 'Basic: manual; Enterprise: direct'] },
  { label: 'Identify variances in stock', values: ['Upon conducting a stocktake', 'Track movement of material through stages'] },
  { label: 'Prepare bills and monitor receivables', values: ['Consolidated across multiple registers', 'Issue GST bills and monitor party balances'] },
  { label: 'Comply with quarry permits', values: ['Maintain via external Government channels', 'Reference volumes from CrusherBook'] },
];

const faqItems = [
  {
    question: 'What is quarry management software?',
    answer: 'Software that captures the key data relating to the dispatch of material from a quarry, stock held, royalty payable, bills and party accounts. In doing so, we enable the quarry owner to readily assess the performance of their site.',
  },
  {
    question: 'What is the purpose of quarry software?',
    answer: 'Typically, quarry sites will wish to monitor the flow of trucks, material volumes and sales. Through our software, they can additionally compute the royalty due and produce GST-compliant bills.',
  },
  {
    question: 'How is royalty managed in the quarry software?',
    answer: 'By defining the royalty rate(s), we can then compute the royalty due for each dispatch. These can be reconciled to the Government payments and verified on the applicable website.',
  },
  {
    question: "Can I use the software to monitor my quarry's permits?",
    answer: 'Yes. You can refer to the relevant volumes of dispatch against the permits and transit. However, you will still need to manage the official records and balances.',
  },
  {
    question: 'How do I use the dispatch module?',
    answer: 'For each lorry, key-in (or receive from weighbridge) the vehicle, net weight, material and sale. The information can then be reported by the above, as well as providing daily and monthly summaries.',
  },
  {
    question: 'Will the software interface with my weighbridge?',
    answer: 'If you purchase the Enterprise package (₹13,999 p.a.), we can implement a direct integration. The other packages require data to be keyed in. We will assess whether your system is compatible during the free demo.',
  },
  {
    question: 'Is the software capable of producing GST bills?',
    answer: 'The software can generate GST-appropriate bills for the sale of quarry material. Input and output GST can be monitored. You can additionally record any sale returns.',
  },
  {
    question: 'Can I run multiple quarries/leases?',
    answer: 'Multiple Crushers and Plants can be managed on the Enterprise package. For multiple leases, we can discuss how best to segregate the records during the free demo.',
  },
  {
    question: 'How much does the quarry software cost?',
    answer: 'There are 3 packages available: Basic (₹9,999 p.a.), Advanced (₹11,999 p.a.) and Enterprise (₹13,999 p.a.). There is no initial implementation charge. Only the Enterprise package offers direct integration with the weighbridge.',
  },
  {
    question: 'Is the software suitable for Crushers?',
    answer: 'The primary activity at a Quarry is the removal of material, its subsequent dispatch and associated royalty and stock. A Crusher will typically focus on the latter 3, and selling the product. We can link the 2 sets of data to the billing and ledgers.',
  },
];

const ctaTitle = 'Arrange a Free Demo';
const ctaText =
  'Please attend with a sample dispatch slip and any corresponding royalty working. We will be happy to show you the relevant functionality and discuss the requirements if you have a weighbridge or multiple sites.';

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
    { '@type': 'ListItem', position: 2, name: 'Quarry Management Software', item: `https://crusherbook.com${PAGE_PATH}` },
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

const gridFor = (count) => (count === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2');

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const QuarryManagementSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', mobile: '', quarry: '', city: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleDemoSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want a free demo of the quarry management software.',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Quarry: ${form.quarry}`,
      `City, State: ${form.city}`,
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
          'quarry management software',
          'quarry management software India',
          'quarry royalty software',
          'quarry dispatch software',
          'quarry permit management software',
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
              <li aria-current="page" className="text-brand-navy">Quarry Management Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight text-brand-navy mb-4 sm:mb-6">
              {heroTitle}
            </h1>
            <p className={sectionLead}>{heroText}</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href="#free-demo" className={primaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Book Free Demo</span>
              </a>
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview / limitations / who it is for */}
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

      {/* Steps */}
      <section className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              {stepsTitle}
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">{stepsLead}</p>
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
          <SectionIntro title={comparisonTitle} />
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
      <section id="free-demo" className="bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 px-4 py-10 sm:py-12 lg:py-16 text-white">
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6">
              {ctaTitle}
            </h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">{ctaText}</p>
          </div>

          <form onSubmit={handleDemoSubmit} className="mx-auto mt-8 sm:mt-10 max-w-3xl rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="demo-name" className="mb-1.5 block text-left text-sm font-medium text-white/90">Name</label>
                <input
                  id="demo-name"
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
                <label htmlFor="demo-mobile" className="mb-1.5 block text-left text-sm font-medium text-white/90">Mobile</label>
                <input
                  id="demo-mobile"
                  type="tel"
                  name="mobile"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={updateField('mobile')}
                  placeholder="Your mobile number"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-quarry" className="mb-1.5 block text-left text-sm font-medium text-white/90">Quarry</label>
                <input
                  id="demo-quarry"
                  type="text"
                  name="quarry"
                  value={form.quarry}
                  onChange={updateField('quarry')}
                  placeholder="Quarry name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-city" className="mb-1.5 block text-left text-sm font-medium text-white/90">City, State</label>
                <input
                  id="demo-city"
                  type="text"
                  name="city"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={updateField('city')}
                  placeholder="City, State"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <button type="submit" className={primaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>Book Free Demo</span>
              </button>
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default QuarryManagementSoftware;