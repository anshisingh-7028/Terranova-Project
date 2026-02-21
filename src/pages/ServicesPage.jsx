import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ShieldCheck, Globe, HeartHandshake } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <ShieldCheck size={42} />,
      title: "Secure & Reliable",
      desc: "Enterprise-grade protection, uptime stability, and advanced monitoring for critical operations.",
    },
    {
      icon: <Globe size={42} />,
      title: "Global Reach",
      desc: "Worldwide operational support, scalable infrastructure, and international ecosystem collaboration.",
    },
    {
      icon: <HeartHandshake size={42} />,
      title: "Trusted Support",
      desc: "A customer-first approach with instant assistance and long-term commitment to satisfaction.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      {/* Header */}
      <Header />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto px-8 py-12"
      >
        <h1 className="text-3xl font-bold mb-4">Our Services</h1>
        <p className="text-slate-600 mb-8 text-lg max-w-3xl">
          At TerraNova, we provide top-tier digital solutions designed to enhance sustainability,
          empower organizations, and support global environmental initiatives.
        </p>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-8 rounded-2xl bg-white shadow-md border border-slate-200 text-center"
            >
              <div className="flex justify-center mb-4 text-emerald-600">{s.icon}</div>
              <h3 className="text-xl font-semibold text-emerald-700">{s.title}</h3>
              <p className="text-slate-600 mt-3">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-16 bg-white p-10 rounded-2xl shadow-md border border-slate-200"
        >
          <h2 className="text-2xl font-bold text-emerald-700 mb-4">Why Choose Us?</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Our services are built with a combination of modern technologies, innovative design,
            real-time analytics, sustainability-driven architecture, and 24/7 customer support.
            Whether you're planting trees, managing global projects, or contributing to environmental
            initiatives — TerraNova empowers your journey with seamless experiences and trusted infrastructure.
          </p>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
