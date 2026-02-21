import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TeamPage() {
  const team = [
    {
      name: "John Carter",
      role: "Founder & CEO",
      img: "https://i.pravatar.cc/300?img=3",
    },
    {
      name: "Alicia Gomez",
      role: "Lead Designer",
      img: "https://i.pravatar.cc/300?img=5",
    },
    {
      name: "Michael Lee",
      role: "Chief Technology Officer",
      img: "https://i.pravatar.cc/300?img=7",
    },
  ];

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
        <h1 className="text-3xl font-bold mb-4">Meet Our Team</h1>

        <p className="text-slate-600 mb-8 text-lg max-w-3xl">
          TerraNova is powered by passionate innovators, creators, and strategists working
          together to build a greener and more sustainable future.
        </p>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-10 mt-10">
          {team.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -6 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 text-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto object-cover shadow-md"
              />
              <h2 className="text-xl font-semibold mt-4 text-emerald-700">
                {member.name}
              </h2>
              <p className="text-slate-600">{member.role}</p>

              {/* Decorative Line */}
              <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full"></div>

              {/* Small Bio */}
              <p className="text-slate-500 text-sm mt-4">
                Dedicated to driving meaningful change through innovation
                and sustainability-focused leadership.
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-16 bg-white p-10 rounded-2xl shadow-md border border-slate-200"
        >
          <h2 className="text-2xl font-bold text-emerald-700 mb-4">
            A Team United by Purpose
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Our team is committed to reimagining environmental sustainability
            with creativity, innovation, and technology. We work collaboratively
            to develop impactful solutions that empower communities and
            organizations around the world.
          </p>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
