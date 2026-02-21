import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Impact from "./pages/Impact";
import CreateLegacy from "./pages/CreateLegacy";
import CertificatesPage from "./pages/CertificatesPage";
import PartnersPage from "./pages/PartnersPage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import DonationPage from "./pages/DonationPage";
import EventsPage from "./pages/EventsPage";
import TeamPage from "./pages/TeamPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/create-legacy" element={<CreateLegacy />} />
        <Route path="/certificates" element={<CertificatesPage />} />
        <Route path="/partners" element={<PartnersPage />} />
          <Route path="/about" element={<AboutPage />} />
  <Route path="/services" element={<ServicesPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/donation" element={<DonationPage />} />
  <Route path="/events" element={<EventsPage />} />
  <Route path="/team" element={<TeamPage />} />
      </Routes>
    </BrowserRouter>
  );
}
