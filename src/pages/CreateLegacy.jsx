import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LegacyCreator from "../components/LegacyCreator";
import useLocalCertificates from "../hooks/useLocalCertificates";

export default function CreateLegacy() {
  const { addCertificate } = useLocalCertificates();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      <Header />

      <div className="max-w-4xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-bold mb-6">Create a Green Legacy</h1>
        <p className="text-slate-600 mb-8">
          Fill in details to generate a digital certificate and contribute to a meaningful environmental cause.
        </p>

        <LegacyCreator onCreate={addCertificate} />
      </div>

      <Footer />

    </div>
  );
}
