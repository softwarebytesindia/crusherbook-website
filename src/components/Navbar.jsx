import { Link } from 'react-router-dom';
import { Menu, X, MessageCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const softwareLinks = [
  ['/stone-crusher-management-software', 'Stone Crusher Management Software'],
  ['/crusher-weighbridge-software', 'Crusher Weighbridge Software'],
  ['/crusher-billing-software', 'Crusher Billing Software'],
  ['/stone-crusher-accounting-software', 'Stone Crusher Accounting Software'],
  ['/crusher-plant-diesel-consumption-tracking-software', 'Diesel Consumption Tracking'],
  ['/crusher-plant-production-tracking-software', 'Production Tracking Software'],
  ['/vehicle-maintenance-reminder-app-for-crusher-plant', 'Vehicle Maintenance Reminder App'],
  ['/crusher-plant-payroll-software', 'Crusher Plant Payroll Software'],
  ['/quarry-management-software', 'Quarry Management Software'],
];

const linksAfter = [
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/features', 'Features'],
];

const WHATSAPP =
  'https://wa.me/916264682508?text=Hello%20Crusherbook%2C%20I%20want%20to%20know%20more%20about%20crusher%20software.';

const desktopLink = 'text-brand-slate hover:text-brand-orange transition-colors font-medium';
const mobileLink =
  'block px-3 py-3 rounded-md text-base font-medium text-brand-slate hover:bg-gray-50 hover:text-brand-orange';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [desktopDrop, setDesktopDrop] = useState(false);
  const [mobileDrop, setMobileDrop] = useState(false);

  const closeAll = () => {
    setIsOpen(false);
    setDesktopDrop(false);
    setMobileDrop(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-5 lg:px-6 xl:max-w-6xl">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <Link to="/" onClick={closeAll} className="flex-shrink-0 flex items-center">
            <img src="/cruhserbook.webp" alt="Crusherbook Logo" className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-7">
            <Link to="/" onClick={closeAll} className={desktopLink}>Home</Link>

            <div
              className="relative h-16 flex items-center"
              onMouseEnter={() => setDesktopDrop(true)}
              onMouseLeave={() => setDesktopDrop(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDesktopDrop(false)}
              onKeyDown={(e) => e.key === 'Escape' && setDesktopDrop(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopDrop(true)}
                aria-expanded={desktopDrop}
                className={`${desktopLink} inline-flex items-center gap-1`}
              >
                Software
                <ChevronDown size={16} className={`transition-transform ${desktopDrop ? 'rotate-180' : ''}`} />
              </button>

              {/* Hidden by CSS, not removed, so search engines can see the links */}
              <div
                className={`${desktopDrop ? 'block' : 'hidden'} absolute left-0 top-full w-80 bg-white border border-gray-100 rounded-xl shadow-xl py-2`}
              >
                {softwareLinks.map(([to, label]) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={closeAll}
                    className="block px-4 py-2 text-sm font-medium text-brand-slate hover:bg-orange-50 hover:text-brand-orange"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {linksAfter.map(([to, label]) => (
              <Link key={to} to={to} onClick={closeAll} className={desktopLink}>{label}</Link>
            ))}

            <a
              href={WHATSAPP}
              target="_blank"
              rel="nofollow noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full font-semibold shadow-md hover:bg-green-700 transition-all text-sm"
            >
              <MessageCircle size={17} />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://app.crusherbook.com"
              target="_blank"
              rel="nofollow noreferrer"
              className="bg-brand-orange text-white px-5 py-2 rounded-full font-semibold shadow-lg transition-all text-sm"
            >
              Login
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="lg:hidden text-brand-slate hover:text-brand-orange"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/" onClick={closeAll} className={mobileLink}>Home</Link>

            <button
              type="button"
              onClick={() => setMobileDrop(!mobileDrop)}
              aria-expanded={mobileDrop}
              className={`${mobileLink} w-full flex items-center justify-between`}
            >
              Software
              <ChevronDown size={18} className={`transition-transform ${mobileDrop ? 'rotate-180' : ''}`} />
            </button>
            {mobileDrop && (
              <div className="ml-3 border-l-2 border-orange-100 pl-2">
                {softwareLinks.map(([to, label]) => (
                  <Link key={to} to={to} onClick={closeAll} className={`${mobileLink} text-sm py-2`}>
                    {label}
                  </Link>
                ))}
              </div>
            )}

            {linksAfter.map(([to, label]) => (
              <Link key={to} to={to} onClick={closeAll} className={mobileLink}>{label}</Link>
            ))}

            <div className="pt-2 px-3 space-y-2">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-600 text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-green-700"
              >
                <MessageCircle size={18} />
                <span>WhatsApp (+91 6264682508)</span>
              </a>
              <a
                href="https://app.crusherbook.com"
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-brand-orange text-center text-white px-6 py-3 rounded-full font-semibold shadow-md"
              >
                Login
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;