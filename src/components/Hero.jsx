import { motion } from "framer-motion";
import Accent from "./Accent";
import { MapPin, Globe } from "lucide-react";

export default function Hero({ onStart }) {
  return (
    <section className="w-full px-8 py-14">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left block */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Leave a <Accent>Green Legacy</Accent> — not just memories.
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Create eco-positive memorials by funding tree plantations, clean
            water projects and carbon offsets. Verified impact & digital memorial pages.
          </p>

          <div className="mt-6 flex gap-4">
            <button
              onClick={onStart}
              className="px-6 py-3 rounded-xl bg-emerald-600 text-white shadow-lg hover:scale-[1.02]"
            >
              Create Legacy
            </button>
            <button className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50">
              Explore Projects
            </button>
          </div>

          <div className="mt-6 flex gap-6 items-center text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin size={16} /> <span>Verified partners in 12 countries</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={16} /> <span>AR memorials & dashboards</span>
            </div>
          </div>
        </motion.div>

        {/* Right block */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-8 -right-8 w-40 h-40 bg-emerald-100 rounded-3xl blur-2xl opacity-60" />
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              alt="forest"
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop"
              className="w-full h-[360px] object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
