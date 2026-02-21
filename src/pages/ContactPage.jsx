import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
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
        <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>

        <p className="text-slate-600 mb-10 max-w-2xl">
          Have questions or want to collaborate with TerraNova?  
          We'd love to hear from you. Send us a message and our team will respond shortly.
        </p>

        {/* Contact Info Blocks */}
        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {[
            {
              icon: <Phone size={26} />,
              title: "Phone",
              text: "+1 (234) 567-890",
            },
            {
              icon: <Mail size={26} />,
              title: "Email",
              text: "support@terranova.com",
            },
            {
              icon: <MapPin size={26} />,
              title: "Location",
              text: "Green City, Earth 2050",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04, y: -4 }}
              className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 text-center"
            >
              <div className="mx-auto p-4 rounded-xl bg-emerald-600 text-white w-fit mb-3">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-slate-500 mt-1">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Form */}
        <div className="grid md:grid-cols-2 gap-12">
          <form className="bg-white shadow-md p-8 rounded-2xl border border-slate-200 space-y-6">
            <h2 className="text-xl font-bold mb-2 text-emerald-700">Send us a message</h2>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
            />

            <button className="w-full bg-emerald-600 text-white p-4 rounded-xl shadow hover:brightness-95">
              Send Message
            </button>
          </form>

          {/* Decorative / Map Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md flex flex-col justify-center"
          >
            <h2 className="text-xl font-bold text-emerald-700 mb-4">Our Office</h2>
            <p className="text-slate-600 mb-6">
              Visit us anytime at our Earth 2050 location.  
              We are working toward a greener tomorrow.
            </p>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-slate-200 rounded-xl flex items-center justify-center text-slate-500">
              Map Coming Soon
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
