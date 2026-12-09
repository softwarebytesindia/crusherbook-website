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
  UserCog,
  Calculator,
  Wallet,
  Users,
  ArrowRightLeft,
  Clock3,
  Shuffle,
  ClipboardList,
  CalendarDays,
  Smartphone,
  IndianRupee,
  Languages,
} from 'lucide-react';
import Seo from '../components/Seo';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20plant%20payroll%20software.`;

const PAGE_PATH = '/crusher-plant-payroll-software';
const PAGE_TITLE = 'Crusher Plant Payroll Software India | Attendance & Wages';
const PAGE_DESCRIPTION =
  'Payroll software for crusher plants: labour attendance, daily wage, advances & deductions, contractor payments. Hindi support. Book a free demo.';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const heroTitle = 'Crusher Plant Payroll Software – Labour Attendance, Daily Wages & Contractor Payments';
const heroText =
  "Payroll software for your crusher plant will maintain a single record per labourer. When using CrusherBook, the munshi simply logs attendance via the mobile app and we produce each labourer's wages and outstanding balance. So no more cross-referencing 3 books at the end of the month! Attendance and money entries all sit together, each one dated, so a question about last Tuesday's payment gets an answer in seconds. We built CrusherBook for the people who run a crusher, from the owner to the munshi and the CA. The app supports both Hindi and English, and the app runs offline when the signal drops.";

const introItems = [
  {
    icon: ClipboardList,
    title: 'What Is Crusher Plant Payroll Software?',
    text: "Crusher Plant Payroll Software is a digital solution designed to manage labour attendance, wage calculations and payment records at crusher plants. It brings all labour-related information together in one place, helping you maintain accurate payroll records and track each labourer's work and payment history. Instead of depending on manual registers maintained by the munshi, you can access updated labour data and check payroll details whenever needed.",
  },
  {
    icon: Shuffle,
    title: 'Why Registers and Excel Fail for Crusher Labour',
    text: "Registers and Excel scatter a labourer's information across multiple documents. Say a labourer takes an advance of Rs. 500, works for half a day during a particular week and 2 weeks later wants to know his outstanding. Your register and your CA's sheet may not match. In CrusherBook, all activity relating to the labourer is stored under his record and timestamped.",
  },
  {
    icon: Users,
    title: 'Who Uses It: Owners, Accountants and Plant Managers',
    text: "As owner, you will want to know the total wage expenditure without having to call anyone. Your CA will rely on our software's output instead of compiling the month's wages again. The munshi can simply record the labourers' daily attendance. Role-based access controls help restrict sensitive information, such as profit margins and selling prices, from site managers.",
  },
];

const contentSections = [
  {
    title: 'Labour Attendance Software for Crusher Plants',
    lead: 'Using our labour attendance software, you no longer copy the labour register into another document at the end of each day. Simply instruct the munshi to press a button to mark everyone present, then amend the exceptions.',
    items: [
      {
        icon: CalendarDays,
        title: 'Daily Attendance by Worker, Shift and Site',
        text: "Each labourer has a record of daily attendance, and the munshi can Mark the labourer as present, absent or present for half a day. We don't currently offer the ability to record attendance broken down by shift or site. If this is required for your operation, please discuss it with us during the demo and we can assess your workflow.",
      },
      {
        icon: Clock3,
        title: 'Overtime and Half-Day Entries',
        text: "The half-day option ensures a labourer who departs at midday won't accrue a full day's wages. However, recording overtime hours isn't a functionality that we currently provide. If overtime makes up a significant proportion of your labourers' wages, please raise this with us at the demo.",
      },
      {
        icon: Smartphone,
        title: 'Mobile Attendance for Supervisors',
        text: 'Due to unreliable network connectivity within many crushing areas, our app lets the munshi or other supervisors record attendance, which uploads once they regain signal. You also control user access, so supervisors cannot see your key commercial information.',
      },
    ],
  },
  {
    title: 'Daily Wage Payroll Software',
    lead: 'Whether your labourers work on a daily basis or operators draw a fixed monthly salary, our daily wage payroll software works out their wages from the recorded attendance. In the monthly salary record, each line shows days worked, accrued salary, advances, payments and balance.',
    items: [
      {
        icon: Calculator,
        title: 'Daily, Weekly and Monthly Wage Cycles',
        text: "If your labourers are typically paid on a Saturday, you can look at the preceding 7 days' records and pay accordingly. Note that we don't currently offer a facility to automate weekly wages, so discuss your routine with us at the demo.",
      },
      {
        icon: Truck,
        title: 'Piece-Rate and Per-Ton Wages for Loaders and Operators',
        text: "A tonnage-paid labourer needs a different calculation from a daily-paid one, and we don't currently advertise an automated facility for the former. At the demo, please bring your pricing schedule so we can consider your workflow.",
      },
      {
        icon: Receipt,
        title: 'Wage Slips and Payment Records',
        text: 'If a labourer queries his balance, you can reference the appropriate line in the monthly salary record, and we also keep a record of all payments made to him. Our current offering does not include individual wage slips.',
      },
    ],
  },
  {
    title: 'Advance and Deduction Tracking',
    lead: 'Say a labourer requests Rs. 2,000 before payday, you hand it over, and before you enter it in your records a lorry pulls up to the gate! Simply enter the amount and date in CrusherBook and we offset it from his salary for that month.',
    items: [
      {
        icon: IndianRupee,
        title: 'Worker Advances and Recovery Schedule',
        text: "Enter each advance when you give it, and the system factors it into that month's salary. If you want to recover a sum over an extended period, we don't currently have a mechanism to input a repayment schedule, so please discuss this with our team.",
      },
      {
        icon: FileText,
        title: 'Deductions for Absence, Fines and Loans',
        text: "Absences and half-days already reduce wages. We don't currently offer the ability to input fines or loans, and you are expected to comply with applicable laws when recording any such deductions. An entry in your accounts is not sufficient.",
      },
      {
        icon: BookOpen,
        title: 'Worker-Wise Ledger of Advances and Balance',
        text: "You can refer to a labourer's record to see his balance outstanding. His record also contains a summary of all advances given and payments made to him.",
      },
    ],
  },
  {
    title: 'Contractor Payment Tracking Software',
    lead: "We understand that crusher plants may also need to track payments made to external labour contractors. Through the Debit and Credit Ledgers and Expense records for Parties, you can collate this information. We don't market a specific solution for managing labour-contractors' payroll and prefer to state this upfront.",
    items: [
      {
        icon: UserCog,
        title: 'Contractor-Wise Work Records and Bills',
        text: "When you record a contractor's expense, it helps to keep his bill and the agreed work details to hand. Our software covers party accounts and expenses, but we don't currently offer gang attendance or contractor bill generation.",
      },
      {
        icon: ArrowRightLeft,
        title: 'Payments Made, Pending and Advance Given',
        text: "Through the Party Dr/Cr records, you can monitor payments made to each labour contractor and the balance payable. Please confirm with our team how to enter any advances, as we haven't validated automatic adjustment against the contractor's next bill.",
      },
      {
        icon: BookOpen,
        title: 'Contractor Ledger and Statement',
        text: 'CrusherBook maintains party-wise debit and credit records for transactions with customers and vendors. If you need a corresponding statement for your labour contractors, please bring a typical example to the demo and we can comment.',
      },
    ],
  },
  {
    title: 'Compliance Records for Labour (PF, ESI, Minimum Wages)',
    lead: "Your CA will need relevant information to support the PF, ESI and Minimum Wage calculations. Our software stores the key records (labourer profiles, daily and monthly wages), but we don't claim to calculate or file any of these.",
    items: [
      {
        icon: UserCog,
        title: 'Worker Details and ID Records',
        text: "Under each labourer's profile, you can store his name, position, mobile number and joining date. Storing copies of ID documents (e.g. Aadhaar, PAN) is not currently a confirmed feature.",
      },
      {
        icon: FileSpreadsheet,
        title: 'Reports Your Accountant Can Use',
        text: "If you pass the Monthly Salary Record and total labour expenses to your CA, he no longer has to reconstruct the labourers' wages. Any salaries you book as plant expenses also appear in the P&L alongside Diesel, Repairs and Boulder.",
      },
    ],
  },
];

const stepsTitle = 'How CrusherBook Simplifies Payroll in 4 Steps';
const stepsLead = 'In summary, our team will guide you through the following 4 stages:';
const steps = [
  'Create labourer and contractor profiles',
  "Log the labourers' daily attendance",
  'Input any labourer advances',
  "Derive wages, record payments and monitor labourers' outstanding",
];

const comparisonTitle = 'Manual Payroll vs CrusherBook Payroll Software';
const comparisonLead = 'Below are the key payroll tasks, done manually or in CrusherBook.';
const comparisonFirstColumn = 'Task';
const comparisonColumns = ['Traditional method', 'CrusherBook'];
const comparisonRows = [
  { label: 'Log morning attendance', values: ['Mark each labourer manually', "Use 'All Present', then edit"] },
  { label: 'Half-day entry', values: ['Ad-hoc register entry', 'Mark 0.5 day'] },
  { label: 'Record advances', values: ['Note somewhere else', "Dated advance in the labourer's record"] },
  { label: 'Derive monthly wages', values: ['Re-aggregate daily register entries', 'View the Monthly Salary Record'] },
  { label: 'Follow up payments', values: ['Check the Cash Book', "View the labourer's payment record"] },
  { label: 'Total labour cost', values: ['Sum individual wages', 'Included in Plant Expenses and P&L'] },
];

const indiaTitle = 'Payroll Software for Crusher Plants in India: Built for Local Practice';
const indiaLead =
  'In India, the munshi may be most at ease with the app in Hindi, while your CA works in English and you likely want to pay labourers via UPI.';
const indiaItems = [
  {
    icon: Languages,
    title: 'Hindi and English Interface',
    text: 'You can operate the application in either Hindi or English, depending on the comfort of each user.',
  },
  {
    icon: Wallet,
    title: 'Cash, UPI and Bank Payment Records',
    text: "You can record that a labourer's salary has been settled by cash, UPI or bank, linked to his record. For example, you may pay a labourer Rs. 800 in cash and an operator's salary by UPI.",
  },
  {
    icon: Calculator,
    title: 'Works Alongside Your Crusher Accounts',
    text: 'Since wages are a continuing cost to the crusher, you can book them in the same accounts you use for Diesel and Boulder purchases. You can then see their impact on your P&L.',
  },
];

const faqItems = [
  {
    question: 'What is crusher plant payroll software?',
    answer: "Our payroll software lets you capture and store each labourer's actions and remuneration at your plant. Using CrusherBook, the munshi records daily presence and your CA relies on these records.",
  },
  {
    question: 'How do I track labour attendance in a crusher plant?',
    answer: "To track labour attendance in CrusherBook, add your labourers, tap 'All Present' and update the exceptions as attended, not attended or 0.5 day. The app syncs once it reconnects.",
  },
  {
    question: 'How do I calculate daily wages for crusher workers?',
    answer: "To calculate daily wages, we use each labourer's recorded attendance and the wage rate you agree. The Monthly Salary Record then shows days worked, wage earned, advances, payments and balance.",
  },
  {
    question: 'How do I track worker advances and deductions?',
    answer: "To track worker advances in CrusherBook, enter each advance with its date when you pay it, and we offset it against that month's salary.",
  },
  {
    question: 'How do I track payments to labour contractors?',
    answer: "To track payments to labour contractors, use our Party Dr/Cr and Expense records. We don't currently market a solution for this, so discuss your process with us at the demo.",
  },
  {
    question: 'Does it handle PF, ESI and minimum wage records?',
    answer: "With our software, you can extract the relevant data and pass it to your CA for PF, ESI and Minimum Wage work. We don't purport to provide or perform any of these calculations.",
  },
  {
    question: 'Can I pay different wage rates for different workers?',
    answer: 'Yes, provided the labourers are paid on a daily and/or monthly basis. For any other variation, please raise it with us at the demo.',
  },
  {
    question: 'Can supervisors mark attendance on mobile?',
    answer: 'Yes, supervisors can log daily attendance on the mobile app, even offline. Of course, you set user access to exclude sensitive information.',
  },
  {
    question: 'What is the price of crusher payroll software in India?',
    answer: 'We offer 3 tiers, starting from ₹9,999 p.a. and rising to ₹11,999 (Advanced) and ₹13,999 (Enterprise). Ask us which plan includes the payroll access and logins your plant needs.',
  },
  {
    question: 'Does payroll connect with crusher accounting?',
    answer: 'Yes, your salaries can be booked in your existing CrusherBook accounts and will form part of the P&L.',
  },
];

const ctaTitle = 'Get a Free Demo of Crusher Plant Payroll Software';
const ctaText =
  "Speak to our team to arrange a quick chat and we can conduct a free demo of our software. Ideally, bring a 'live' scenario, e.g. 10 labourers, some 0.5 day entries, 2 advances and last week's payments. Once satisfied, our team will help onboard your plant to CrusherBook.";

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
    { '@type': 'ListItem', position: 2, name: 'Crusher Plant Payroll Software', item: `https://crusherbook.com${PAGE_PATH}` },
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

const CrusherPayrollSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // No backend needed: the details go to WhatsApp as a ready-made message
  const handleDemoSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello Crusherbook, I want a free demo of the crusher plant payroll software.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Plant location: ${form.location}`,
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
          'crusher plant payroll software',
          'crusher labour attendance software',
          'daily wage payroll software',
          'crusher contractor payment tracking',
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
              <li aria-current="page" className="text-brand-navy">Crusher Plant Payroll Software</li>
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

      {/* What is / why fail / who uses */}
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
            {steps.map((title, i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className={darkHeading}>{title}</h3>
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
            <div className="grid gap-4 sm:grid-cols-3">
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
                <label htmlFor="demo-phone" className="mb-1.5 block text-left text-sm font-medium text-white/90">Phone</label>
                <input
                  id="demo-phone"
                  type="tel"
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={updateField('phone')}
                  placeholder="Mobile number"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-location" className="mb-1.5 block text-left text-sm font-medium text-white/90">Plant location</label>
                <input
                  id="demo-location"
                  type="text"
                  name="location"
                  autoComplete="address-level2"
                  value={form.location}
                  onChange={updateField('location')}
                  placeholder="City and state"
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

export default CrusherPayrollSoftware;