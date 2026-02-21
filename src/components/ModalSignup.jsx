import { AnimatePresence, motion } from "framer-motion";
import Card from "./Card";

export default function ModalSignup({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-2xl">
            <Card>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">Get started</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Create a legacy & let us verify your environmental impact.
                  </p>
                </div>

                <button onClick={onClose} className="text-slate-400 text-lg">✕</button>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-600">Full name</label>
                  <input className="mt-2 w-full rounded-lg border px-4 py-2" />
                </div>

                <div>
                  <label className="text-sm text-slate-600">Email</label>
                  <input className="mt-2 w-full rounded-lg border px-4 py-2" />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm text-slate-600">Reason</label>
                  <textarea className="mt-2 w-full rounded-lg border px-4 py-2 h-24" />
                </div>

                <div className="md:col-span-2 flex justify-end gap-3">
                  <button onClick={onClose} className="px-5 py-3 rounded-xl border">Cancel</button>
                  <button className="px-5 py-3 rounded-xl bg-emerald-600 text-white">Continue</button>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
