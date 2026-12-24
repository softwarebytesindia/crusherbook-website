import { Link } from 'react-router-dom';
import { Receipt, Factory, ClipboardList, Boxes, Truck, ArrowRight, MessageCircle } from 'lucide-react';
import Seo from '../components/Seo';

const PAGE_PATH = '/software';
const PAGE_TITLE = 'All CrusherBook Software | Stone Crusher & Quarry Software';
const PAGE_DESCRIPTION =
  'See all CrusherBook software for stone crusher plants and quarries: billing, accounts, production, stock and vehicles. Book a free demo.';
const DEMO_URL =
  'https://wa.me/916264682508?text=Hello%20Crusherbook%2C%20I%20want%20a%20demo%20for%20crusher%20software.';

const groups = [
  { title: 'Billing and accounts', icon: Receipt, items: [
    ['/stone-crusher-accounting-software', 'Stone Crusher Accounting Software', 'Party ledger, cash, bank and profit reports.'],
    ['/crusher-billing-software', 'Crusher Billing Software', 'Per ton and cft billing with GST invoices.'],
    ['/crusher-plant-expense-tracking-software', 'Expense Tracking Software', 'Record daily plant expenses.'],
    ['/crusher-hisab-kitab-app', 'Crusher Hisab Kitab App', 'Keep your crusher’s hisab on your phone.'],
    ['/crusher-plant-payment-reminder-software', 'Crusher Payment Reminder Software', 'Follow up pending party payments.'],
    ['/crusher-udhari-payment-reminder-app', 'Crusher Udhari Reminder App', 'Track udhari and send reminders.'],
  ] },
  { title: 'Plant and quarry', icon: Factory, items: [
    ['/stone-crusher-plant-management-software', 'Crusher Plant Management Software', 'Run slips, stock, sales and costs together.'],
    ['/quarry-management-system', 'Quarry Management System', 'Manage work from the mine onwards.'],
    ['/quarry-crusher-management-software', 'Quarry Crusher Software', 'Quarry and crusher in one flow.'],
    ['/stone-crusher-management-app', 'Stone Crusher App', 'See your plant from your mobile.'],
    ['/boulder-crusher-plant-software', 'Boulder Crusher Plant Software', 'Boulder entry to aggregate sales.'],
    ['/gitti-plant-software', 'Gitti Plant Software', 'Gitti sales, stock and party accounts.'],
    ['/crusher-plant-ke-liye-software', 'Crusher Plant ke liye Software', 'Hindi aur English mein crusher software.'],
    ['/crusher-plant-cloud-software', 'Crusher Plant Cloud Software', 'Online access to your plant records.'],
  ] },
  { title: 'Production', icon: ClipboardList, items: [
    ['/stone-crusher-production-management-software', 'Production Management Software', 'Manage daily crusher production.'],
    ['/crusher-plant-production-report-software', 'Production Report Software', 'Daily and monthly production reports.'],
    ['/crusher-machine-production-tracking-software', 'Machine Production Tracking', 'Machine hours and meter readings.'],
  ] },
  { title: 'Stock', icon: Boxes, items: [
    ['/stone-crusher-inventory-management-software', 'Inventory Management Software', 'Boulder, gitti, dust and sand stock.'],
    ['/stone-crusher-raw-material-tracking-software', 'Raw Material Tracking Software', 'Track incoming raw material.'],
    ['/stone-crusher-boulder-production-tracking-software', 'Boulder Tracking Software', 'Record every boulder trip.'],
  ] },
  { title: 'Vehicles', icon: Truck, items: [
    ['/stone-crusher-plant-vehicle-management-software', 'Vehicle Management Software', 'Own and hired vehicle records.'],
    ['/crusher-plant-vehicle-mileage-tracking-software', 'Vehicle Mileage Tracking', 'Diesel use and meter readings.'],
    ['/stone-crusher-fleet-management-software', 'Fleet Management Software', 'Manage trucks and trips.'],
  ] },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://crusherbook.com/' },
    { '@type': 'ListItem', position: 2, name: 'All CrusherBook Software', item: `https://crusherbook.com${PAGE_PATH}` },
  ],
};

const container = 'w-full max-w-5xl mx-auto sm:px-5 lg:px-6 xl:max-w-6xl';

const Software = () => (
  <div className="w-full">
    <Seo title={PAGE_TITLE} description={PAGE_DESCRIPTION} path={PAGE_PATH} schema={breadcrumbSchema}
      keywords={['stone crusher software', 'quarry software', 'crusher plant software']} />

    <section className="bg-gradient-to-b from-orange-50/70 to-white px-4 py-10 sm:py-14 text-center">
      <div className={container}>
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-brand-slate">
          <ol className="flex justify-center gap-1.5">
            <li><Link to="/" className="hover:text-brand-orange hover:underline">Home</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-brand-navy">Software</li>
          </ol>
        </nav>
        <h1 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">All CrusherBook Software</h1>
        <p className="text-base md:text-lg text-brand-slate">Software for stone crusher plants and quarries.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <a key={g.title} href={`#${g.title.toLowerCase().replaceAll(' ', '-')}`}
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-brand-navy hover:border-brand-orange hover:text-brand-orange">
              {g.title}
            </a>
          ))}
        </div>
      </div>
    </section>

    {groups.map(({ title, icon: Icon, items }, i) => (
      <section key={title} id={title.toLowerCase().replaceAll(' ', '-')}
        className={`scroll-mt-20 px-4 py-10 sm:py-12 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
        <div className={container}>
          <h2 className="mb-6 flex items-center gap-3 text-2xl md:text-3xl font-bold text-brand-navy">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            {title}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([to, name, text]) => (
              <Link key={to} to={to}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand-orange hover:shadow-md">
                <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-orange">{name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-slate">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                  View details <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className="bg-brand-navy px-4 py-12 text-center text-white">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Not sure which one you need?</h2>
      <p className="mb-6 text-white/80">Tell us about your plant and we will show you a free demo.</p>
      <a href={DEMO_URL} target="_blank" rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3.5 font-semibold text-white shadow-lg hover:bg-green-700">
        <MessageCircle className="h-4 w-4" aria-hidden /> Book Free Demo
      </a>
    </section>
  </div>
);

export default Software;