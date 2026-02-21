import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Leaf, Loader2, CheckCircle2 } from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DonationPage() {
  const [amount, setAmount] = useState("");
  const [donor, setDonor] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("eco_donations")) || [];
    setDonations(saved);
  }, []);

  const handleDonate = () => {
    if (!amount || !donor) return alert("Please fill all fields");

    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);

      const newDonation = {
        name: donor,
        amount: Number(amount),
        time: new Date().toLocaleString(),
      };

      const updated = [newDonation, ...donations];
      setDonations(updated);
      localStorage.setItem("eco_donations", JSON.stringify(updated));

      setAmount("");
      setDonor("");

      setTimeout(() => setSuccess(false), 2000);
    }, 2000);
  };

  const staticFeed = [
    { name: "Green Earth Org", amount: 5000, time: "1 hour ago" },
    { name: "Nitin Singh", amount: 1200, time: "3 hours ago" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      <Header />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3 text-emerald-700">
            <Leaf className="text-emerald-600" /> Support The Environment
          </h1>

          <p className="text-slate-600 mb-10 text-lg max-w-2xl">
            Your donation helps plant trees, protect wildlife, and build a greener future.
          </p>

          {/* Donation Card */}
          <div className="p-8 bg-white shadow-md rounded-2xl border border-slate-200 space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              value={donor}
              onChange={(e) => setDonor(e.target.value)}
              className="w-full p-4 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500"
            />

            <input
              type="number"
              placeholder="Enter Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-4 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-emerald-500"
            />

            <button
              onClick={handleDonate}
              disabled={processing}
              className="w-full bg-emerald-600 text-white p-4 rounded-xl hover:bg-emerald-700 disabled:opacity-70 flex justify-center items-center gap-2"
            >
              {processing ? <Loader2 className="animate-spin" /> : "Donate Now"}
            </button>

            {success && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex justify-center"
              >
                <CheckCircle2 className="text-emerald-600" size={60} />
              </motion.div>
            )}
          </div>

          {/* Donation Feed */}
          <h2 className="text-2xl font-semibold mt-12 mb-4 text-emerald-700">
            Recent Contributions
          </h2>

          <div className="space-y-4">
            {[...donations, ...staticFeed].map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-5 bg-white border border-slate-200 shadow-md rounded-xl flex justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-800">{d.name}</p>
                  <p className="text-sm text-slate-500">{d.time}</p>
                </div>
                <p className="text-emerald-700 font-bold text-xl">
                  ₹{d.amount}
                </p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
