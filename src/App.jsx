import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Certificates from "./pages/Certificates";
import Taxes from "./pages/Taxes";
import Grievances from "./pages/Grievances";  // ✅ fixed import
import NotFound from "./pages/NotFound";
import PropertyTaxForm from "./pages/taxes/PropertyTaxForm";
import WaterTaxForm from "./pages/taxes/WaterTaxForm";
import ElectricityBillForm from "./pages/taxes/ElectricityBillForm";
import GasTaxForm from "./pages/taxes/GasTaxForm";
import LandTaxForm from "./pages/taxes/LandTaxForm";
import BirthCertificateForm from "./pages/certificates/BirthCertificateForm";
import DeathCertificateForm from "./pages/certificates/DeathCertificateForm";
import CommunityCertificateForm from "./pages/certificates/CommunityCertificateForm";
import IncomeCertificateForm from "./pages/certificates/IncomeCertificateForm";
import NativityCertificateForm from "./pages/certificates/NativityCertificateForm";
import FirstGraduateCertificateForm from "./pages/certificates/FirstGraduateCertificateForm";
import Admin from "./pages/Admin";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/taxes" element={<Taxes />} />
            <Route path="/grievances" element={<Grievances />} />   {/* ✅ fixed route */}
            {/* Taxes forms */}
            <Route path="/taxes/property" element={<PropertyTaxForm />} />
            <Route path="/taxes/water" element={<WaterTaxForm />} />
            <Route path="/taxes/electricity" element={<ElectricityBillForm />} />
            <Route path="/taxes/gas" element={<GasTaxForm />} />
            <Route path="/taxes/land" element={<LandTaxForm />} />
            {/* Certificates forms */}
            <Route path="/certificates/birth" element={<BirthCertificateForm />} />
            <Route path="/certificates/death" element={<DeathCertificateForm />} />
            <Route path="/certificates/community" element={<CommunityCertificateForm />} />
            <Route path="/certificates/income" element={<IncomeCertificateForm />} />
            <Route path="/certificates/nativity" element={<NativityCertificateForm />} />
            <Route path="/certificates/first-graduate" element={<FirstGraduateCertificateForm />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="footer">
          © 2025 Municipality Portal | Designed with ❤️ for citizens
        </footer>
      </div>
    </Router>
  );
}

export default App;
