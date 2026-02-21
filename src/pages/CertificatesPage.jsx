import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Certificates from "../components/Certificates";
import useLocalCertificates from "../hooks/useLocalCertificates";

export default function CertificatesPage() {
  const { certificates } = useLocalCertificates();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      <Header />

      <div className="max-w-6xl mx-auto px-8 py-12">
        <h1 className="text-3xl font-bold mb-6">Your Generated Certificates</h1>
        <p className="text-slate-600 mb-8">
          These certificates were generated from your contributions and memorial dedications.
        </p>

        <Certificates items={certificates} />
      </div>

      <Footer />

    </div>
  );
}
