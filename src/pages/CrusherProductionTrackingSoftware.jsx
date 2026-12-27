import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown, CheckCircle2, XCircle, MessageCircle, ClipboardList, Shuffle, Users, Layers, ArrowRightLeft,
  Gauge, FileText, ChartColumnBig, Receipt, Smartphone, WifiOff, Building2, Scale, Search, Mountain, Fuel,
  TrendingUp, Languages, MapPin,
} from 'lucide-react';
import Seo from '../components/Seo';

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Crusherbook, I want a demo for crusher plant production tracking software.')}`;
const PAGE_PATH = '/crusher-plant-production-tracking-software';
const PAGE_TITLE = 'Crusher Production Tracking Software India | CrusherBook';
const PAGE_DESCRIPTION = 'Track daily crusher output, shift-wise production, stock and wastage in one system. Crusher plant production software for India. Book a free demo.';
const H1 = 'Crusher Plant Production Tracking Software – Daily Output, Shift Reports & Stock Control';

/* ---------- Content: [icon, title, text] ---------- */
const introCards = [
  [ClipboardList, 'What Is Crusher Plant Production Tracking Software?', 'Crusher plant production tracking software records what the plant produces by product and day, and compares it with stock and dispatch, so owners see output and profit without manual registers.'],
  [Shuffle, 'Why Excel and Registers Fail in Crusher Plants', 'Registers hold what someone remembered to write, and Excel holds what someone remembered to type. Neither joins boulders in, gitti out, diesel and dispatch, so the gaps between them quietly drain your margin month after month.'],
  [Users, 'Who Needs It: Owners, Plant Managers and Shift Supervisors', 'Owners who live in another city, plant managers answerable for every ton, and supervisors running the floor all need one shared record, so nobody ever argues from memory about yesterday’s real output or tomorrow’s planned dispatch.'],
];

// [heading, lead, cards]
const sections = [
  ['Daily Output Tracking for Crusher Plants', 'Production output is one of the most important figures for crusher plant owners, but it is not always available on time. CrusherBook helps automate production recording and daily output reporting using the entries recorded in the system.', [
    [Layers, 'Product-Wise Output: 10mm, 20mm, Dust and GSB', 'Log what the plant produced by product and grade, such as 10mm, 20mm, dust and GSB, so the stock on your phone always matches the stock in your actual yard.'],
    [ArrowRightLeft, 'Input vs Output: Boulders In, Aggregates Out', 'Boulder trips from your mine or suppliers go in, gitti comes out, and every movement is logged, so you see exactly how much of the feed became sellable product today.'],
    [Gauge, 'Machine Meter Readings and Running Hours', 'Enter machine and vehicle meter readings every day, so running hours sit beside output and diesel, and a machine that burns more fuel than it produces stands out very quickly.'],
  ]],
  ['Daily and Monthly Production Reports', 'Your numbers should arrive without anyone preparing them.', [
    [FileText, 'Daily Production Report', 'Each evening, CrusherBook builds an automatic report of the day’s production, dispatch, stock and profit, so you read the plant’s result before leaving the plant, not weeks later.'],
    [ChartColumnBig, 'Monthly Production Report', 'At month-end you get an automatic monthly report built from the same daily entries, so each monthly figure is the sum of real working days, never a guess.'],
    [Receipt, 'Sales by Product, Party and Vehicle', 'Party-wise, material-wise and vehicle-wise sales reports show where each day’s production went, so output, dispatch and billing can be compared side by side on one screen every day.'],
  ]],
  ['Real-Time Crusher Production Monitoring', 'A plant you cannot see from your phone is hard to manage from another city.', [
    [Smartphone, 'Live Owner Dashboard on Mobile', 'Open the CrusherBook mobile app for sales, stock and daily reports wherever you are, so you know exactly where the plant stands without phoning the site or driving there yourself.'],
    [WifiOff, 'Offline Entry for Weak-Signal Quarry Sites', 'Slips and daily reports keep working offline when the quarry signal drops, and entries sync once you are back online, so weak connectivity never quietly leaves gaps in your records.'],
    [Building2, 'Multi-Plant View from One Account', 'On the Enterprise plan, one login shows separate and combined stock, sales and expense reports for every plant, so comparing your sites takes one screen instead of many phone calls.'],
  ]],
  ['Production, Dispatch and Stock Reconciliation', 'Output means little unless it matches what left your gate.', [
    [Scale, 'How Production Links to Weighbridge Dispatch', 'Every weighbridge entry reduces stock as soon as a truck is billed, while boulder trips and production add to it, so output, dispatch and stock are read from one record that nobody ever retypes.'],
    [Search, 'Catching Stock Shortages and Leakage Early', 'Because stock moves with every weighment, any gap between what the yard should hold and what you actually see becomes visible quickly, while you can still easily trace which truck or load caused it.'],
  ]],
  ['Cost and Efficiency Tracking', 'Tons are only half the story. The other half is what each ton cost you.', [
    [Mountain, 'Boulder In, Gitti Out: The Numbers Behind Yield', 'Because boulders in and gitti out are recorded, you have the two figures needed to work out yield and recovery, and can compare days and months using the same entries.'],
    [Fuel, 'Diesel Consumption and Daily Expenses', 'Track diesel consumption beside machine and vehicle meter readings, and record labour, blasting and repair costs daily, so you see exactly what your plant’s output really costs to produce today.'],
    [TrendingUp, 'Daily Profit and Loss', 'Sales less boulder, diesel, hire, salary and expenses give the profit of the day, so you judge the plant in rupees instead of impressions, and catch a bad day early.'],
  ]],
];

const features = [
  ['Output', 'boulder in, gitti out and production reports'],
  ['Stock', 'boulders, aggregate, dust and sand in real-time'],
  ['Diesel', 'consumption tracking with machine and vehicle readings'],
  ['Reports', 'automatic daily and monthly production and profit'],
  ['Mobile', 'sales, stock and daily reports, even offline'],
  ['Plants', 'separate and combined reports across crushers (Enterprise)'],
];

const steps = [
  ['Record input and output.', 'Log boulder trips in and the day’s production out, with machine meter readings and diesel, from the app or a computer.'],
  ['Stock updates.', 'Boulder stock falls and product stock rises automatically, so the yard figure on your phone is the real figure for today, not yesterday.'],
  ['Weighbridge dispatch.', 'When a truck is billed, the corresponding weighbridge dispatch reduces the available stock automatically.'],
  ['Review the gaps.', 'Open the daily production, sales and profit report before leaving, and compare output, dispatch and stock to find any gap worth checking.'],
];

const rows = [
  ['Boulder in and gitti out together', 'Written separately', 'Tracked together'],
  ['Stock after every dispatch', 'Counted by hand', 'Updates automatically'],
  ['Diesel and machine readings', 'Loose notes', 'Logged daily'],
  ['Daily production and profit report', 'Built manually', 'Automatic'],
  ['Owner view from a phone', 'Not possible', 'Mobile app, offline support'],
  ['Several plants in one view', 'Separate files', 'Enterprise plan'],
  ['Built for crusher plants', 'No', 'Yes'],
];

const indiaCards = [
  [Languages, 'Hindi and English Interface', 'CrusherBook works in Hindi and English, so your munshi, supervisor and accountant each use the language they know best, and nobody ever struggles with unfamiliar software.'],
  [MapPin, 'Built in Raipur with Crusher Owners', 'SoftwareBytes in Raipur builds CrusherBook closely alongside crusher owners, so features follow how plants truly run, from boulder trips to dispatch, not software adapted from abroad.'],
  [Smartphone, 'Mobile Access for Owners Across Cities', 'Owners in different cities check sales, stock and daily reports on the mobile app, with offline support for quarry sites where the signal comes and goes.'],
];

const faqs = [
  ['What is crusher plant production tracking software?', 'Crusher plant production tracking software records what a plant produces by product and day, and compares it with stock and dispatch. CrusherBook tracks boulders in, gitti out, diesel and machine readings, then shows owners output and profit in automatic daily reports, without any handwritten registers or Excel sheets to maintain.'],
  ['How do I track daily output in a stone crusher plant?', 'Record the boulders that came in and the product that went out each single day, then compare both with stock and dispatch. CrusherBook does this automatically: boulder trips add to input, production and weighbridge dispatch update stock, and the daily report shows any gap you need to check, right away.'],
  ['What does a daily production report show?', 'A daily production report shows what the plant produced, dispatched and held in stock that day, along with its costs and net profit. CrusherBook creates it automatically from your entries, with party-wise, material-wise and vehicle-wise sales, so you read the day’s real result before leaving the plant, not days later.'],
  ['Can I monitor my crusher plant production in real time?', 'Yes. Owners can open the CrusherBook mobile app to see sales, stock and daily reports from anywhere, as entries are saved at the plant. Slip entry and reports also work offline for sites with weak signal, and your entries sync once you are back online, so nothing is ever lost.'],
  ['How is production linked to stock and dispatch?', 'Production and boulder trips add to stock, and each weighbridge dispatch reduces it automatically when the truck is billed. Because every movement sits in one record, any gap between what the yard should hold and what you actually see becomes visible quickly, so you can check for leakage or errors.'],
  ['How do I calculate crusher plant yield and recovery?', 'Divide total saleable output by the input quantity and multiply by 100. Tracking this every day shows whether your plant is losing material to dust, wastage or errors. CrusherBook records boulders in and gitti out, so you have both numbers ready for the calculation each day, without searching old registers.'],
  ['Can I track diesel and electricity cost per ton?', 'Yes, you can track diesel. CrusherBook records diesel consumption, machine and vehicle meter readings, and daily expenses such as labour, blasting and repairs, and your daily profit shows how each cost affects the plant’s margin, so you can spot a machine that burns too much fuel and act on it.'],
  ['Does it work for multiple crusher plants?', 'Yes. The Enterprise plan lets you manage several crusher plants from one login, with separate and combined stock, sales and expense reports for each plant and for the whole group. Each plant’s data stays separate, so owners compare sites on one single screen instead of phoning every single plant manager.'],
  ['What is the price of crusher production tracking software in India?', 'CrusherBook has two plans: Advanced at Rs 19,999 + GST per year and Enterprise at Rs 24,999 + GST per year. Prices vary by features, logins and plants, and there is no hidden setup fee. Production reports, boulder and stock tracking and diesel tracking are part of the software. Start with a free trial today.'],
  ['Does it connect with billing and the weighbridge?', 'Yes. In CrusherBook, each weighbridge dispatch reduces stock automatically and flows into the sales slip, GST invoice and party ledger, so production, sales and accounts match. On the Enterprise plan, weights come straight from the weighbridge itself, and on Advanced you can photograph the slip and let AI read it.'],
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];
const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'Crusher Plant Production Tracking Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};

/* ------------------------------------------------------------------ */
/* Shared class names (same system as the Stone Crusher page)          */
/* ------------------------------------------------------------------ */
const sectionHeading = 'text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold text-brand-navy mb-4 sm:mb-6 leading-tight';
const darkSectionHeading = 'text-2xl sm:text-3xl md:text-4xl lg:text-[2.2rem] font-bold leading-tight mb-4 sm:mb-6';
const sectionLead = 'text-sm sm:text-base md:text-lg leading-relaxed text-brand-slate';
const container = 'w-full max-w-5xl mx-auto px-0 sm:px-5 lg:px-6 xl:max-w-6xl';
const pad = 'px-4 py-10 sm:py-12 lg:py-16';
const darkSection = `bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy/95 ${pad} text-white`;
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-green-700';
const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-full border border-brand-orange bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-brand-orange transition hover:-translate-y-0.5 hover:bg-orange-50';
const card = 'rounded-2xl border border-gray-200 bg-white p-6 shadow-sm';
const cardGradient = 'rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 shadow-sm';
const cardRed = 'rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/60 to-white p-6 shadow-sm';
const iconBoxOrange = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange mb-4';
const iconBoxNavy = 'flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy mb-4';
const iconBoxRed = 'flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600 mb-4';
const inputClass = 'w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm sm:text-base text-white placeholder-white/50 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/40';

const SectionIntro = ({ title, lead }) => (
  <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
    <h2 className={sectionHeading}>{title}</h2>
    {lead && <p className={sectionLead}>{lead}</p>}
  </div>
);

// extras: index -> small visual shown inside that card
const CardGrid = ({ items, cols = 'md:grid-cols-3', cardClass = card, iconClass = iconBoxOrange, extras = {}, redIndex }) => (
  <div className={`grid gap-4 sm:gap-5 ${cols}`}>
    {items.map(([Icon, title, text], i) => (
      <div key={title} className={i === redIndex ? cardRed : cardClass}>
        <div className={i === redIndex ? iconBoxRed : iconClass}><Icon className="h-5 w-5" /></div>
        <h3 className="text-lg font-bold text-brand-navy mb-2">{title}</h3>
        <p className="text-sm sm:text-base leading-relaxed text-brand-slate">{text}</p>
        {extras[i]}
      </div>
    ))}
  </div>
);

const ChatButton = () => (
  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
    <MessageCircle className="h-4 w-4" /><span>Chat on WhatsApp</span>
  </a>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
const CrusherProductionTrackingSoftware = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Hello Crusherbook, I want to start the free trial of the production tracking software.\nName: ${form.name}\nPhone Number: ${form.phone}\nPlant Location: ${form.location}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      <Seo title={PAGE_TITLE} description={PAGE_DESCRIPTION} path={PAGE_PATH} schema={breadcrumbSchema} />
      {schemas.map((data) => (
        <script key={data['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      ))}

      {/* Hero */}
      <section className={darkSection}>
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-5 text-center text-xs sm:text-sm text-white/70">
            <Link to="/" className="hover:text-white hover:underline">Home</Link> / <span className="text-white">Crusher Plant Production Tracking Software</span>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight mb-4 sm:mb-6">{H1}</h1>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">Crusher plant production tracking software records what your plant produces each day by product, and compares it with boulders fed, stock and dispatch. CrusherBook does this from the weighbridge onwards, so owners see output, stock and profit in automatic daily reports on mobile, in English and Hindi.</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href="#free-trial" className={primaryButton}><MessageCircle className="h-4 w-4" /><span>Start Free Trial</span></a>
              <ChatButton />
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <CardGrid items={introCards} cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {sections.map(([title, lead, items], i) => (
        <section key={title} className={`${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} ${pad}`}>
          <div className={container}>
            <SectionIntro title={title} lead={lead} />
            <CardGrid items={items} cols={items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} cardClass={i % 2 === 0 ? card : cardGradient} iconClass={i % 2 === 0 ? iconBoxOrange : iconBoxNavy} />
          </div>
        </section>
      ))}

      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Key Features at a Glance" lead="Each feature below sits inside our complete stone crusher management software, alongside weighbridge, billing and accounting." />
          <ul className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([label, text]) => (
              <li key={label} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden />
                <p className="text-sm sm:text-base leading-relaxed text-brand-slate"><strong className="text-brand-navy">{label}:</strong> {text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={darkSection}>
        <div className={container}>
          <h2 className={`${darkSectionHeading} mb-8 text-center`}>How Crusher Production Tracking Works (4 Steps)</h2>
          <ol className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-sm font-bold">{i + 1}</span>
                <h3 className="mb-2 text-xl font-bold leading-tight">{title}</h3>
                <p className="text-sm leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Manual Tracking vs CrusherBook Production Software" lead="Registers and Excel record the plant after the fact. We record it as it happens." />
          <div className="max-h-[70vh] overflow-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="sticky top-0 bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">What you need</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Register and Excel</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold text-brand-orange">CrusherBook</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {rows.map(([need, manual, app]) => (
                  <tr key={need}>
                    <th scope="row" className="p-3 sm:p-4 text-left font-medium text-brand-navy">{need}</th>
                    <td className="p-3 sm:p-4 text-center text-brand-slate"><XCircle className="mr-1.5 inline h-4 w-4 text-gray-400" aria-hidden />{manual}</td>
                    <td className="bg-orange-50/60 p-3 sm:p-4 text-center font-semibold text-brand-navy"><CheckCircle2 className="mr-1.5 inline h-4 w-4 text-green-700" aria-hidden />{app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <SectionIntro title="Production Tracking India: Built for Local Crusher Plants" lead="We build for plants like yours, not for generic factories." />
          <CardGrid items={indiaCards} cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      {/* FAQ */}
      <section className={`bg-gradient-to-b from-gray-50 via-white to-gray-50/50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Frequently Asked Questions" />
          <div className="space-y-3 sm:space-y-4">
            {faqs.map(([question, answer], index) => {
              const open = expandedFAQ === index;
              return (
                <div key={question} className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <h3>
                    <button type="button" onClick={() => setExpandedFAQ(open ? -1 : index)} aria-expanded={open} aria-controls={`faq-panel-${index}`} className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-3">
                      <span className="text-base sm:text-lg font-bold text-brand-navy">{`Q${index + 1}. ${question}`}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-brand-navy transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </h3>
                  <div id={`faq-panel-${index}`} hidden={!open} className="border-t border-gray-100 px-5 py-4 sm:px-6 sm:py-5">
                    <p className="text-sm sm:text-base leading-relaxed text-brand-slate">{answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA with form */}
      <section id="free-trial" className={darkSection}>
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className={darkSectionHeading}>Start Your Free Trial of Crusher Production Tracking Software</h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">Try CrusherBook on your own plant for 14 days. Our team sets it up and moves your old data, and you decide after seeing your own production figures.</p>
          </div>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 sm:mt-10 max-w-3xl rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[['name', 'Name', 'text', 'Your name'], ['phone', 'Phone Number', 'tel', 'Your phone number'], ['location', 'Plant Location', 'text', 'City or district']].map(([key, label, type, hint]) => (
                <label key={key} className="block text-left text-sm font-medium text-white/90">
                  <span className="mb-1.5 block">{label}</span>
                  <input type={type} name={key} required={key !== 'location'} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={hint} className={inputClass} />
                </label>
              ))}
            </div>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <button type="submit" className={primaryButton}><MessageCircle className="h-4 w-4" /><span>Start Free Trial</span></button>
              <ChatButton />
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CrusherProductionTrackingSoftware;