import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      {/* Header */}
      <Header />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto px-8 py-12"
      >
        <h1 className="text-3xl font-bold mb-4">About TerraNova</h1>

        <p className="text-slate-600 text-lg leading-relaxed mb-8">
          TerraNova is a next-generation environmental sustainability platform,
          dedicated to empowering people and organizations to contribute toward
          a greener future. Our mission is to plant trees, restore ecosystems,
          and create measurable environmental impact using innovative technology.
        </p>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[
            {
              title: "Innovation",
              desc: "We embrace cutting-edge technology to design solutions that create real impact."
            },
            {
              title: "Quality",
              desc: "Our processes and systems maintain world-class standards across all operations."
            },
            {
              title: "Transparency",
              desc: "We ensure complete visibility of every planted tree, contribution, and outcome."
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              className="p-6 shadow-md bg-white rounded-2xl border border-slate-200"
            >
              <h3 className="text-xl font-semibold text-emerald-700">{item.title}</h3>
              <p className="text-slate-600 mt-3">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-16 p-8 rounded-2xl bg-white shadow-md border border-slate-200"
        >
          <h2 className="text-2xl font-bold mb-4 text-emerald-700">Our Mission</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Our mission is simple — to make environmental sustainability accessible
            for everyone. Through tree plantations, carbon tracking, and ecological
            restoration, TerraNova ensures that every action results in measurable,
            positive change for our planet.
          </p>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
