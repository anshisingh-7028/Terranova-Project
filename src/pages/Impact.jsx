import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImpactDashboard from "../components/ImpactDashboard";
import Stats from "../components/Stats";
import mockImpactSeries from "../data/mockImpactSeries";

export default function Impact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      <Header />

      <div className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-bold mb-4">Environmental Impact Overview</h1>
        <p className="text-slate-600 mb-8">
          Detailed monthly insights into trees planted, CO₂ offset, and impact distribution.
        </p>

        <Stats series={mockImpactSeries} />
        <ImpactDashboard series={mockImpactSeries} />
      </div>

      <Footer />

    </div>
  );
}
