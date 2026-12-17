import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle, ChevronDown, CheckCircle2, XCircle, Truck, Wrench, Clock3,
  ClipboardList, ShieldCheck, IdCard, BellRing, AlertTriangle, Scale, Fuel, ChartColumnBig,
  FileText, Handshake,
} from 'lucide-react';
import Seo from '../components/Seo';

const WHATSAPP_NUMBER = '916264682508';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Crusherbook, I want a demo of the vehicle maintenance reminder app.')}`;
const PAGE_PATH = '/vehicle-maintenance-reminder-app';
const PAGE_TITLE = 'Vehicle Maintenance Reminder App for Crusher Plant Fleets';
const PAGE_DESCRIPTION = 'Dumper service reminders and vehicle document expiry alerts for crusher plants: insurance, PUC, fitness, permit & maintenance. Book a free demo.';
const H1 = 'Vehicle Maintenance Reminder App for Crusher Plants – Dumper Service & Document Expiry Alerts';

/* ---------- Content: [icon, title, text] ---------- */
const whoCards = [
  [Truck, 'Why Crusher Plant Fleets Need One', 'A crusher plant runs on dumpers, tippers and loaders, and one missed service or expired paper can stop a loaded truck at the worst moment. A reminder app keeps every due date visible well before the day it matters.'],
  [Wrench, 'Who Uses It: Owners, Fleet Managers and Workshop In-Charges', 'Owners who want fewer surprises, fleet managers who juggle dozens of vehicles and papers, and workshop in-charges who plan servicing all need one shared list of due dates, so everyone sees exactly what is due this week, and when.'],
];

const serviceCards = [
  [Clock3, 'Service Reminders by Running Hours, Kilometres or Date', 'Set each service to fall due by running hours, kilometres or calendar date, whichever suits the machine, and the reminder appears before the limit passes, not after the breakdown happens.'],
  [Wrench, 'Track Oil Change, Filters, Tyres, Brakes and Greasing', 'Log the oil and spares issued to each vehicle, plus maintenance and repair expenses, with daily, 7-day, 30-day and lifetime totals, so nobody guesses what a dumper has really consumed.'],
  [ClipboardList, 'Service History for Each Dumper, Tipper and Loader', 'Every dumper, tipper and loader keeps a ledger of trips, diesel, oil, parts and maintenance, so you see past jobs in one place and can prove them to a buyer.'],
];

const documentCards = [
  [ShieldCheck, 'Insurance, PUC, Fitness, Permit and Road Tax', 'Store insurance, fitness and other vehicle papers against each vehicle, and the system counts days to each expiry, so you see which paper is expiring and which truck owns it.'],
  [IdCard, 'Driver Licence and Badge Expiry', 'Keep each driver’s licence and badge expiry beside the vehicle they drive, so a loaded truck never leaves the gate with a driver whose licence paper has quietly lapsed unnoticed.'],
  [BellRing, 'Alerts 30, 15 and 7 Days Before Expiry', 'The system counts the days to each expiry and warns you in advance, so there is time to renew, instead of rushing to an office on the very last afternoon.'],
];

const insuranceCards = [
  [ShieldCheck, 'Renewal Reminders and Policy Records', 'Keep each vehicle’s insurance expiry on record and get a clear advance warning before it lapses, so every single truck and dumper stays fully covered without anyone ever chasing papers in a drawer or phoning the agent late.'],
  [AlertTriangle, 'Why a Lapsed Policy Is Costly', 'A lapsed policy means an accident or theft involving a loaded dumper is paid from your own pocket, and the loss can easily cost you far more than the premium you saved by delaying the renewal this month.'],
];

const preventiveCards = [
  [Wrench, 'Preventive vs Breakdown Maintenance', 'Breakdown maintenance waits for a failure and pays for it in lost trips, while preventive maintenance services machines on schedule, so repairs are planned, cheaper and never arrive in the middle of a rush.'],
  [ChartColumnBig, 'Maintenance Cost per Vehicle and per Trip', 'Maintenance, repair, spare parts, oil and diesel costs are tracked per vehicle beside its trip count, so you can easily compare totals and see which dumper is quietly costing the most to keep running.'],
  [ClipboardList, 'Spare Parts and Workshop Records', 'Note the spare parts fitted and the repair bills for each vehicle, with dates and amounts, so repairs have a trail and you can question a bill or a part that failed too early.'],
];

const fleetCards = [
  [Scale, 'Trip Data from the Weighbridge', 'Every weighbridge entry carries the vehicle number, so trips and loads for each own or hired truck build up automatically, and you see how hard each single vehicle is working.'],
  [Fuel, 'Diesel Use and Cost per Vehicle', 'CrusherBook tracks diesel consumption beside machine and vehicle meter readings, so you can compare fuel use between vehicles and quickly notice a dumper that drinks far more than the rest.'],
  [FileText, 'Driver-Wise and Vehicle-Wise Reports', 'Vehicle-wise reports show trips, diesel and mileage for each truck, and every vehicle’s ledger keeps the full story, so comparing one dumper against another takes just minutes, not an afternoon.'],
];

const benefitCards = [
  [Wrench, 'Fewer Breakdowns and Lower Repair Cost', 'Servicing on time catches worn parts before they fail, so you face fewer roadside breakdowns, fewer lost trips and smaller repair bills, and your dumpers earn money instead of waiting in the workshop yard.'],
  [FileText, 'No Fines for Expired Documents', 'An expired PUC, fitness or permit can mean a fine or a stopped vehicle, so reminders sent well before each date let you renew in time and keep every truck legally on the road.'],
  [Handshake, 'Better Records for Insurance Claims and Resale', 'Dated service, insurance and repair records for each vehicle support an insurance claim, and a clean history gives a buyer real confidence and helps you ask a fair price when you sell the vehicle.'],
];

const steps = [
  [Truck, 'Add the vehicle.', 'Enter each dumper, tipper, loader or hired truck once, with its number, type and meter reading, and it joins your fleet list.'],
  [ClipboardList, 'Set service and document dates.', 'Choose service intervals by hours, kilometres or date, and enter insurance, fitness and other vehicle paper expiry dates just once.'],
  [BellRing, 'Get alerts.', 'The owner and supervisor get a WhatsApp message before each service or paper falls due, automatically on the Advanced plan, with no chasing.'],
  [Wrench, 'Renew or service, then update.', 'After renewal or servicing, update the record with the new due date, and the next reminder is then set automatically.'],
];

const rows = [
  ['Service due dates', 'Memory and notes', 'Reminder before the date'],
  ['Document expiry (insurance, fitness, vehicle papers)', 'Files and diary', 'Advance warning before expiry'],
  ['Service history per vehicle', 'Scattered papers', 'One ledger per vehicle'],
  ['Maintenance cost per vehicle', 'Separate bills', 'Beside trips and diesel'],
  ['Own and hired trucks', 'Separate lists', 'One fleet list'],
  ['Link to trips and diesel', 'None', 'Same software'],
];

const faqs = [
  ['What is a vehicle maintenance reminder app?', 'A vehicle maintenance reminder app tracks service dates and document expiry for your trucks, dumpers and loaders, and alerts you well before each falls due. CrusherBook adds this to your crusher plant software, so fleet records, trips, diesel and reminders stay together, in English and Hindi, on mobile and computer.'],
  ['How do I set service reminders for dumpers?', 'Add each dumper with its current meter reading, choose a service interval by running hours, kilometres or date, and enter the date of the last service. CrusherBook then reminds you before the next one is due, and you update the record once the job is completely finished at the workshop.'],
  ['Which vehicle documents need renewal in India?', 'Most commercial vehicles in India need valid insurance, a PUC certificate, a fitness certificate, a permit and road tax, and drivers need a valid licence and badge. Rules vary by vehicle type and state, so confirm your exact list with your transport office or CA before relying on any reminder.'],
  ['Can I get document expiry reminders on WhatsApp?', 'Yes. The owner and supervisor get a WhatsApp message before a service or a paper falls due, the same channel CrusherBook uses for bills and payment reminders. Automatic alerts are on the Advanced plan, and every due date also stays clearly visible inside the app at any time, even offline.'],
  ['What happens if truck insurance expires?', 'If truck insurance expires, the vehicle is uninsured, so an accident, theft or damage is paid from your own pocket, and running it on the road without valid insurance is also an offence. Renew well before the date every year, and let CrusherBook’s timely advance warnings simply make that automatic.'],
  ['What is preventive maintenance for crusher plant vehicles?', 'Preventive maintenance means servicing vehicles on a fixed schedule of hours, kilometres or dates, before parts fail, instead of repairing them after a breakdown. For crusher plant dumpers and loaders it reduces lost trips, and CrusherBook’s reminders help you keep that schedule without relying on any one busy person’s memory.'],
  ['Is there a free vehicle maintenance reminder app for trucks?', 'No, CrusherBook is not a free app. It starts at Rs 9,999 per year, with no hidden setup fee, and you can book a free demo before you pay. Prices vary by features, logins and plants, and automatic WhatsApp reminders start with the Advanced plan at Rs 11,999 per year.'],
  ['Can I track maintenance cost per vehicle?', 'Yes. CrusherBook tracks maintenance, repair, spare parts, oil and diesel costs for each vehicle beside its trip count, so you can see which dumper costs the most to run. Trips, diesel consumption and meter readings already sit in the software, so the numbers you compare all come from one place.'],
  ['Can I add hired trucks as well as my own?', 'Yes. CrusherBook keeps records for both your own fleet and hired trucks, so each vehicle, whether owned or hired, has its own trips, loads and details in one fleet list. You can add service dates and document expiry for any vehicle you want to track, owned or hired.'],
  ['Does it work with the rest of CrusherBook?', 'Yes. Reminders sit inside CrusherBook, so vehicle trips from the weighbridge, diesel consumption, meter readings, party ledgers and daily reports all share the same vehicle list. You enter a truck only once, and its records then appear wherever you need them most, from billing and plant accounts to fleet reports.'],
];

/* ---------- Schema ---------- */
const schemas = [
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How the Reminder System Works (4 Steps)', step: steps.map(([, name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })) },
];
const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'Vehicle Maintenance Reminder App', item: `https://crusherbook.com${PAGE_PATH}` },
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

const Pills = ({ items }) => (
  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
    {items.map(([label, colour]) => <span key={label} className={`rounded-full px-3 py-1 ${colour}`}>{label}</span>)}
  </div>
);
const green = 'bg-green-100 text-green-800';
const amber = 'bg-amber-100 text-amber-800';
const red = 'bg-red-100 text-red-800';

const ChatButton = () => (
  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
    <MessageCircle className="h-4 w-4" /><span>Chat on WhatsApp</span>
  </a>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
const VehicleMaintenanceReminderApp = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', location: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Hello Crusherbook, I want to book a free demo of the fleet reminder app.\nName: ${form.name}\nPhone Number: ${form.phone}\nPlant Location: ${form.location}`;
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
            <Link to="/" className="hover:text-white hover:underline">Home</Link> / <span className="text-white">Vehicle Maintenance Reminder App</span>
          </nav>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-bold leading-tight tracking-tight mb-4 sm:mb-6">{H1}</h1>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">A vehicle maintenance reminder app tracks service dates and document expiry for your trucks, dumpers and loaders, and alerts you well before each falls due. CrusherBook adds this to your crusher plant software, so fleet records, trips, diesel and reminders stay together, in English and Hindi.</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href="#free-demo" className={primaryButton}><MessageCircle className="h-4 w-4" /><span>Book Free Demo</span></a>
              <ChatButton />
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <SectionIntro title="What Is a Vehicle Maintenance Reminder App?" />
          <CardGrid items={whoCards} cols="md:grid-cols-2" cardClass={cardGradient} iconClass={iconBoxNavy} />
        </div>
      </section>

      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Dumper Service Reminder App" lead="No dumper should learn it is overdue from a breakdown. CrusherBook tracks kilometre and hour meter readings alongside calendar dates, so each service is flagged before it falls due." />
          <CardGrid items={serviceCards} extras={{ 0: <Pills items={[['Service due in 12 hours / 500 km', amber]]} /> }} />
        </div>
      </section>

      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <SectionIntro title="Vehicle Document Expiry Reminder" lead="A single expired paper can stop a loaded truck at the gate. The owner and supervisor get a WhatsApp message before a paper falls due, automatically on the Advanced plan." />
          <CardGrid items={documentCards} cardClass={cardGradient} iconClass={iconBoxNavy} extras={{ 2: <Pills items={[['30 days', green], ['15 days', amber], ['7 days', red]]} /> }} />
        </div>
      </section>

      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Insurance Reminder App for Trucks and Dumpers" lead="Insurance is the paper nobody notices until the day it matters. CrusherBook warns you in advance of every insurance expiry, so renewal is a task, not an emergency." />
          <CardGrid items={insuranceCards} cols="md:grid-cols-2" redIndex={1} />
        </div>
      </section>

      <section className={`bg-white ${pad}`}>
        <div className={container}>
          <SectionIntro title="Preventive Maintenance Software for Crusher Plants" lead="We built this to move your fleet from fixing to planning. CrusherBook tracks maintenance, repair, spare parts, oil and diesel costs for each vehicle, beside its trip count." />
          <CardGrid items={preventiveCards} cardClass={cardGradient} iconClass={iconBoxNavy} extras={{ 0: <Pills items={[['Reactive repair', red], ['Planned service', green]]} /> }} />
        </div>
      </section>

      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Fleet Records Linked to Your Crusher Plant Software" lead="Your fleet already lives in CrusherBook through trips, diesel and meter readings. Vehicle-wise reports show trips, diesel, mileage and ledgers for each truck." />
          <p className="mb-6 text-center font-semibold text-brand-navy">Weighbridge → Vehicle record → Reports</p>
          <CardGrid items={fleetCards} />
        </div>
      </section>

      {/* How it works */}
      <section className={darkSection}>
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <h2 className={darkSectionHeading}>How the Reminder System Works (4 Steps)</h2>
          </div>
          <ol className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([, title, text], i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-6">
                <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-sm font-bold">{i + 1}</span>
                <h3 className="mb-2 text-xl font-bold leading-tight sm:text-2xl lg:text-[1.75rem]">{title}</h3>
                <p className="text-sm leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className={`bg-gray-50 ${pad}`}>
        <div className={container}>
          <SectionIntro title="Manual Tracking vs CrusherBook Reminder App" lead="Diaries and Excel depend on someone remembering to look. We remind you." />
          <div className="max-h-[70vh] overflow-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="sticky top-0 bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-left font-bold">What you need</th>
                  <th scope="col" className="p-3 sm:p-4 text-center font-bold">Diary and Excel</th>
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
          <SectionIntro title="Benefits for Crusher Plant Owners" />
          <CardGrid items={benefitCards} cardClass={cardGradient} />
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
      <section id="free-demo" className={darkSection}>
        <div className={container}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className={darkSectionHeading}>Get a Free Demo of the Crusher Fleet Reminder App</h2>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/80">See how CrusherBook keeps your dumpers serviced and your papers current. Our team sets it up with your own vehicles, and you decide after seeing your own fleet.</p>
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
              <button type="submit" className={primaryButton}><MessageCircle className="h-4 w-4" /><span>Book Free Demo</span></button>
              <ChatButton />
            </div>
            <p className="mt-3 text-center text-sm text-white/70">No hidden setup fee</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default VehicleMaintenanceReminderApp;