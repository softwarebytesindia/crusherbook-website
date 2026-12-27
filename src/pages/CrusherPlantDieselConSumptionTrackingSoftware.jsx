import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, ClipboardList, Factory, FileText, Smartphone, Truck, IndianRupee, Languages } from 'lucide-react';
import Seo from '../components/Seo';

const WHATSAPP_NUMBER = '916264682508';
const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const CHAT_URL = wa('Hello Crusherbook, I want to know about crusher production tracking software.');

const PAGE_PATH = '/crusher-plant-production-tracking-software';
const PAGE_TITLE = 'Crusher Production Tracking Software India | CrusherBook';
const PAGE_DESCRIPTION =
  'Track daily crusher output, shift-wise production, stock and wastage in one system. Crusher plant production software for India. Book a free demo.';

const heroTitle = 'Crusher Plant Production Tracking Software – Daily Output, Shift Reports & Stock Control';
const heroText =
  'Crusher plant production tracking software records what your plant produces each day by product, and compares it with boulders fed, stock and dispatch. CrusherBook does this from the weighbridge onwards, so owners see output, stock and profit in automatic daily reports on mobile, in English and Hindi.';

const intro = [
  ['What Is Crusher Plant Production Tracking Software?', 'Crusher plant production tracking software records what the plant produces by product and day, and compares it with stock and dispatch, so owners see output and profit without manual registers.'],
  ['Why Excel and Registers Fail in Crusher Plants', 'Registers hold what someone remembered to write, and Excel holds what someone remembered to type. Neither joins boulders in, gitti out, diesel and dispatch, so the gaps between them quietly drain your margin month after month.'],
  ['Who Needs It: Owners, Plant Managers and Shift Supervisors', "Owners who live in another city, plant managers answerable for every ton, and supervisors running the floor all need one shared record, so nobody ever argues from memory about yesterday's real output or tomorrow's planned dispatch."],
];

const sections = [
  { icon: Factory, title: 'Daily Output Tracking for Crusher Plants', lead: 'Production output is one of the most important figures for crusher plant owners, but it is not always available on time. CrusherBook helps automate production recording and daily output reporting using the entries recorded in the system.', items: [
    ['Product-Wise Output: 10mm, 20mm, Dust and GSB', 'Log what the plant produced by product and grade, such as 10mm, 20mm, dust and GSB, so the stock on your phone always matches the stock in your actual yard.'],
    ['Input vs Output: Boulders In, Aggregates Out', 'Boulder trips from your mine or suppliers go in, gitti comes out, and every movement is logged, so you see exactly how much of the feed became sellable product today.'],
    ['Machine Meter Readings and Running Hours', 'Enter machine and vehicle meter readings every day, so running hours sit beside output and diesel, and a machine that burns more fuel than it produces stands out very quickly.'],
  ] },
  { icon: FileText, title: 'Daily and Monthly Production Reports', lead: 'Your numbers should arrive without anyone preparing them.', items: [
    ['Daily Production Report', "Each evening, CrusherBook builds an automatic report of the day's production, dispatch, stock and profit, so you read the plant's result before leaving the plant, not weeks later."],
    ['Monthly Production Report', 'At month-end you get an automatic monthly report built from the same daily entries, so each monthly figure is the sum of real working days, never a guess.'],
    ['Sales by Product, Party and Vehicle', "Party-wise, material-wise and vehicle-wise sales reports show where each day's production went, so output, dispatch and billing can be compared side by side on one screen every day."],
  ] },
  { icon: Smartphone, title: 'Real-Time Crusher Production Monitoring', lead: 'A plant you cannot see from your phone is hard to manage from another city.', items: [
    ['Live Owner Dashboard on Mobile', 'Open the CrusherBook mobile app for sales, stock and daily reports wherever you are, so you know exactly where the plant stands without phoning the site or driving there yourself.'],
    ['Offline Entry for Weak-Signal Quarry Sites', 'Slips and daily reports keep working offline when the quarry signal drops, and entries sync once you are back online, so weak connectivity never quietly leaves gaps in your records.'],
    ['Multi-Plant View from One Account', 'On the Enterprise plan, one login shows separate and combined stock, sales and expense reports for every plant, so comparing your sites takes one screen instead of many phone calls.'],
  ] },
  { icon: Truck, title: 'Production, Dispatch and Stock Reconciliation', lead: 'Output means little unless it matches what left your gate.', items: [
    ['How Production Links to Weighbridge Dispatch', 'Every weighbridge entry reduces stock as soon as a truck is billed, while boulder trips and production add to it, so output, dispatch and stock are read from one record that nobody ever retypes.'],
    ['Catching Stock Shortages and Leakage Early', 'Because stock moves with every weighment, any gap between what the yard should hold and what you actually see becomes visible quickly, while you can still easily trace which truck or load caused it.'],
  ] },
  { icon: IndianRupee, title: 'Cost and Efficiency Tracking', lead: 'Tons are only half the story. The other half is what each ton cost you.', items: [
    ['Boulder In, Gitti Out: The Numbers Behind Yield', 'Because boulders in and gitti out are recorded, you have the two figures needed to work out yield and recovery, and can compare days and months using the same entries.'],
    ['Diesel Consumption and Daily Expenses', "Track diesel consumption beside machine and vehicle meter readings, and record labour, blasting and repair costs daily, so you see exactly what your plant's output really costs to produce today."],
    ['Daily Profit and Loss', 'Sales less boulder, diesel, hire, salary and expenses give the profit of the day, so you judge the plant in rupees instead of impressions, and catch a bad day early.'],
  ] },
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
  ['Record input and output', "Log boulder trips in and the day's production out, with machine meter readings and diesel, from the app or a computer."],
  ['Stock updates', 'Boulder stock falls and product stock rises automatically, so the yard figure on your phone is the real figure for today, not yesterday.'],
  ['Weighbridge dispatch', 'When a truck is billed, the corresponding weighbridge dispatch reduces the available stock automatically.'],
  ['Review the gaps', 'Open the daily production, sales and profit report before leaving, and compare output, dispatch and stock to find any gap worth checking.'],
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

const india = [
  ['Hindi and English Interface', 'CrusherBook works in Hindi and English, so your munshi, supervisor and accountant each use the language they know best, and nobody ever struggles with unfamiliar software.'],
  ['Built in Raipur with Crusher Owners', 'SoftwareBytes in Raipur builds CrusherBook closely alongside crusher owners, so features follow how plants truly run, from boulder trips to dispatch, not software adapted from abroad.'],
  ['Mobile Access for Owners Across Cities', 'Owners in different cities check sales, stock and daily reports on the mobile app, with offline support for quarry sites where the signal comes and goes.'],
];

const faqs = [
  ['What is crusher plant production tracking software?', 'Crusher plant production tracking software records what a plant produces by product and day, and compares it with stock and dispatch. CrusherBook tracks boulders in, gitti out, diesel and machine readings, then shows owners output and profit in automatic daily reports, without any handwritten registers or Excel sheets to maintain.'],
  ['How do I track daily output in a stone crusher plant?', 'Record the boulders that came in and the product that went out each single day, then compare both with stock and dispatch. CrusherBook does this automatically: boulder trips add to input, production and weighbridge dispatch update stock, and the daily report shows any gap you need to check, right away.'],
  ['What does a daily production report show?', "A daily production report shows what the plant produced, dispatched and held in stock that day, along with its costs and net profit. CrusherBook creates it automatically from your entries, with party-wise, material-wise and vehicle-wise sales, so you read the day's real result before leaving the plant, not days later."],
  ['Can I monitor my crusher plant production in real time?', 'Yes. Owners can open the CrusherBook mobile app to see sales, stock and daily reports from anywhere, as entries are saved at the plant. Slip entry and reports also work offline for sites with weak signal, and your entries sync once you are back online, so nothing is ever lost.'],
  ['How is production linked to stock and dispatch?', 'Production and boulder trips add to stock, and each weighbridge dispatch reduces it automatically when the truck is billed. Because every movement sits in one record, any gap between what the yard should hold and what you actually see becomes visible quickly, so you can check for leakage or errors.'],
  ['How do I calculate crusher plant yield and recovery?', 'Divide total saleable output by the input quantity and multiply by 100. Tracking this every day shows whether your plant is losing material to dust, wastage or errors. CrusherBook records boulders in and gitti out, so you have both numbers ready for the calculation each day, without searching old registers.'],
  ['Can I track diesel and electricity cost per ton?', "Yes, you can track diesel. CrusherBook records diesel consumption, machine and vehicle meter readings, and daily expenses such as labour, blasting and repairs, and your daily profit shows how each cost affects the plant's margin, so you can spot a machine that burns too much fuel and act on it."],
  ['Does it work for multiple crusher plants?', "Yes. The Enterprise plan lets you manage several crusher plants from one login, with separate and combined stock, sales and expense reports for each plant and for the whole group. Each plant's data stays separate, so owners compare sites on one single screen instead of phoning every single plant manager."],
  ['What is the price of crusher production tracking software in India?', 'CrusherBook has two plans: Advanced at Rs 19,999 + GST per year and Enterprise at Rs 24,999 + GST per year. Prices vary by features, logins and plants, and there is no hidden setup fee. Production reports, boulder and stock tracking and diesel tracking are part of the software. Start with a free trial today.'],
  ['Does it connect with billing and the weighbridge?', 'Yes. In CrusherBook, each weighbridge dispatch reduces stock automatically and flows into the sales slip, GST invoice and party ledger, so production, sales and accounts match. On the Enterprise plan, weights come straight from the weighbridge itself, and on Advanced you can photograph the slip and let AI read it.'],
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'Crusher Plant Production Tracking Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
};

const section = 'px-4 py-10 sm:py-12 lg:py-16';
const container = 'w-full max-w-5xl mx-auto sm:px-5 lg:px-6 xl:max-w-6xl';
const heading = 'text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4';
const lead = 'text-sm sm:text-base md:text-lg leading-relaxed text-brand-slate';
const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3.5 font-semibold text-white shadow-lg hover:bg-green-700';
const secondary = 'inline-flex items-center justify-center gap-2 rounded-full border border-brand-orange bg-white px-5 py-3.5 font-semibold text-brand-orange hover:bg-orange-50';

const Intro = ({ title, text }) => (
  <div className="max-w-3xl mx-auto text-center mb-8">
    <h2 className={`${heading} text-brand-navy`}>{title}</h2>
    {text && <p className={lead}>{text}</p>}
  </div>
);

const Cards = ({ items, icon: Icon, as: Heading = 'h3' }) => (
  <div className={`grid gap-5 ${items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
    {items.map(([title, text]) => (
      <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange mb-4">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
        <Heading className="text-lg font-bold text-brand-navy mb-2">{title}</Heading>
        <p className="text-sm sm:text-base leading-relaxed text-brand-slate">{text}</p>
      </div>
    ))}
  </div>
);

const CrusherProductionTrackingSoftware = () => {
  const [openFAQ, setOpenFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Crusherbook, I want to start a free trial of production tracking software.\nName: ${form.name}\nPhone: ${form.phone}\nPlant location: ${form.location}`;
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full">
      <Seo title={PAGE_TITLE} description={PAGE_DESCRIPTION} path={PAGE_PATH} schema={breadcrumbSchema}
        keywords={['crusher production tracking software', 'crusher plant production software', 'crusher daily production report']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />

      <section className={`${section} bg-gradient-to-b from-orange-50/70 to-white`}>
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-4 text-xs sm:text-sm text-brand-slate">
            <ol className="flex flex-wrap justify-center gap-1.5">
              <li><Link to="/" className="hover:text-brand-orange hover:underline">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-brand-navy">Crusher Plant Production Tracking Software</li>
            </ol>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className={`${heading} text-brand-navy`}>{heroTitle}</h1>
            <p className={lead}>{heroText}</p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <a href="#free-trial" className={primary}>Start Free Trial</a>
              <a href={CHAT_URL} target="_blank" rel="noreferrer" className={secondary}>
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className={container}><Cards items={intro} icon={ClipboardList} as="h2" /></div>
      </section>

      {sections.map((s, i) => (
        <section key={s.title} className={`${section} ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className={container}>
            <Intro title={s.title} text={s.lead} />
            <Cards items={s.items} icon={s.icon} />
          </div>
        </section>
      ))}

      <section className={`${section} bg-gray-50`}>
        <div className={container}>
          <Intro title="Key Features at a Glance" text="Each feature below sits inside our complete stone crusher management software, alongside weighbridge, billing and accounting." />
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map(([name, text]) => (
              <li key={name} className="rounded-xl border border-gray-200 bg-white p-4 text-brand-slate">
                <strong className="text-brand-navy">{name}:</strong> {text}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center">
            <Link to="/stone-crusher-management-software" className="font-semibold text-brand-orange hover:underline">Stone crusher management software</Link>
          </p>
        </div>
      </section>

      <section className={`${section} bg-brand-navy text-white`}>
        <div className={container}>
          <h2 className={`${heading} text-center mb-8`}>How Crusher Production Tracking Works (4 Steps)</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange font-bold">{i + 1}</span>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${section} bg-gray-50`}>
        <div className={container}>
          <Intro title="Manual Tracking vs CrusherBook Production Software" text="Registers and Excel record the plant after the fact. We record it as it happens." />
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  {['What you need', 'Register and Excel', 'CrusherBook'].map((c) => <th key={c} scope="col" className="p-4 text-left">{c}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {rows.map(([label, manual, book]) => (
                  <tr key={label}>
                    <th scope="row" className="p-4 text-left font-medium text-brand-navy">{label}</th>
                    <td className="p-4 text-brand-slate">{manual}</td>
                    <td className="p-4 font-semibold text-brand-navy bg-orange-50/60">{book}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className={container}>
          <Intro title="Production Tracking India: Built for Local Crusher Plants" text="We build for plants like yours, not for generic factories." />
          <Cards items={india} icon={Languages} />
        </div>
      </section>

      <section className={`${section} bg-gray-50`}>
        <div className={container}>
          <Intro title="Frequently Asked Questions" />
          <div className="space-y-3">
            {faqs.map(([q, a], i) => (
              <div key={q} className="rounded-xl border border-gray-200 bg-white shadow-sm">
                <h3>
                  <button type="button" onClick={() => setOpenFAQ(openFAQ === i ? -1 : i)} aria-expanded={openFAQ === i}
                    className="w-full text-left p-5 flex items-center justify-between gap-3 font-bold text-brand-navy">
                    {q}
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${openFAQ === i ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                </h3>
                <p hidden={openFAQ !== i} className="border-t border-gray-100 px-5 py-4 text-sm sm:text-base leading-relaxed text-brand-slate">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="free-trial" className={`${section} bg-brand-navy text-white`}>
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className={heading}>Start Your Free Trial of Crusher Production Tracking Software</h2>
            <p className="text-white/80 leading-relaxed">Try CrusherBook on your own plant for 14 days. Our team sets it up and moves your old data, and you decide after seeing your own production figures.</p>
          </div>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-3xl rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[['name', 'Name', 'text'], ['phone', 'Phone Number', 'tel'], ['location', 'Plant Location', 'text']].map(([field, label, type]) => (
                <label key={field} className="text-left text-sm font-medium">
                  {label}
                  <input type={type} required={field !== 'location'} value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-brand-orange focus:outline-none" />
                </label>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <button type="submit" className={primary}>Start Free Trial</button>
              <a href={CHAT_URL} target="_blank" rel="noreferrer" className={secondary}>
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CrusherProductionTrackingSoftware;