import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import Features from './pages/Features';
import KeywordLanding from './pages/KeywordLanding';
import CrusherErpBuyingGuide from './pages/CrusherErpBuyingGuide';
import { landingPages } from './data/landingPages';
import StoneCrusherManagementSoftware from './pages/StoneCrusherManagementSoftware';
import CrusherWeighbridgeSoftware from "./pages/CrusherWeighbridgeSoftware";
import CrusherBillingSoftware from './pages/CrusherBillingSoftware';
import StoneCrusherAccountingSoftware from './pages/StoneCrusherAccountingSoftware';
import CrusherProductionTrackingSoftware from './pages/CrusherProductionTrackingSoftware';
import CrusherPayrollSoftware from './pages/CrusherPayrollSoftware';
import QuarryManagementSoftware from './pages/QuarryManagementSoftware';
import VehicleMaintenanceReminderApp from './pages/VehicleMaintenanceReminderApp';

import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import TermsAndConditions from "./pages/legal/TermsAndConditions";
import RefundCancellationPolicy from "./pages/legal/RefundCancellationPolicy";
import Software from './pages/Software';
function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/how-to-choose-crusher-plant-erp-software" element={<CrusherErpBuyingGuide />} />
          <Route path="/stone-crusher-management-software" element={<StoneCrusherManagementSoftware />} />
          <Route path="/crusher-weighbridge-software" element={<CrusherWeighbridgeSoftware />} />
          <Route path="/crusher-billing-software" element={<CrusherBillingSoftware />} />
          <Route path="/stone-crusher-accounting-software" element={<StoneCrusherAccountingSoftware />} />
          <Route path="/vehicle-maintenance-reminder-app-for-crusher-plant" element={<VehicleMaintenanceReminderApp />} />
          <Route path="/crusher-plant-payroll-software" element={<CrusherPayrollSoftware />} />
          <Route path="/quarry-management-software" element={<QuarryManagementSoftware />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/refund-cancellation-policy" element={<RefundCancellationPolicy />} />
          <Route path="/crusher-plant-diesel-consumption-tracking-software" element={<CrusherProductionTrackingSoftware />} />
          <Route path="/software" element={<Software />} />
          <Route path="/crusher-plant-production-tracking-software" element={<CrusherProductionTrackingSoftware />} />
          {landingPages.map(({ slug }) => (
            <Route key={slug} path={`/${slug}`} element={<KeywordLanding key={slug} slug={slug} />} />
          ))}
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
