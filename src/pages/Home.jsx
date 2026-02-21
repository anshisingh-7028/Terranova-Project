import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ImpactDashboard from "../components/ImpactDashboard";
import Certificates from "../components/Certificates";
import LegacyCreator from "../components/LegacyCreator";
import Partners from "../components/Partners";
import ModalSignup from "../components/ModalSignup";

import mockImpactSeries from "../data/mockImpactSeries";
import useLocalCertificates from "../hooks/useLocalCertificates";

export default function Home() {
  const { certificates, addCertificate } = useLocalCertificates();
  const [open, setOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">

      <Header onOpenSignup={() => setOpen(true)} />
      <Hero onStart={() => setOpen(true)} />

      <Stats series={mockImpactSeries} />

      <main className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <ImpactDashboard series={mockImpactSeries} />
          <Certificates items={certificates} />
        </div>

        <div className="space-y-6">
          <LegacyCreator onCreate={addCertificate} />
        </div>
      </main>

      <Partners />
      <Footer />

      <ModalSignup open={open} onClose={() => setOpen(false)} />

    </div>
  );
}
