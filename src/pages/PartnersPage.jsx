import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Partners from "../components/Partners";

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      <Header />

      <div className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-bold mb-6">Our Global Impact Partners</h1>
        <p className="text-slate-600 mb-8">
          TerraNova collaborates with verified NGOs, forest departments, and climate-focused organizations.
        </p>

        <Partners />
      </div>

      <Footer />

    </div>
  );
}
