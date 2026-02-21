"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dayjs from "dayjs";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      title: "Health Awareness Camp",
      date: "2026-05-13",
      desc: "A full-day wellness and health screening program for the community.",
      location: "City Community Hall",
      participants: "500+ expected",
      img: "https://media.istockphoto.com/id/2207970640/photo/multigenerational-family-having-breakfast-in-nature.jpg?s=2048x2048&w=is&k=20&c=RGp1YCbConJqVjt8OqFsH7qly4uDk4fVQnJLkgU7mYg=",
    },
    {
      title: "Annual Charity Run",
      date: "2026-05-07",
      desc: "A 10km marathon to raise funds for children's education and health.",
      location: "Central Park",
      participants: "2000+ runners",
      img: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?w=800",
    },
    {
      title: "Blood Donation Drive",
      date: "2026-07-22",
      desc: "A blood donation initiative to support government health programs.",
      location: "Red Cross Center",
      participants: "800+ volunteers",
      img: "https://plus.unsplash.com/premium_photo-1682309740788-04a5451ee019?q=80&w=1212&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    }
  ];

  const getCountdown = (eventDate) => {
    const now = dayjs();
    const target = dayjs(eventDate);
    const diff = target.diff(now, "second");

    if (diff <= 0) return "Event Started";

    const d = Math.floor(diff / (3600 * 24));
    const h = Math.floor((diff % (3600 * 24)) / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;

    return `${d}d : ${h}h : ${m}m : ${s}s`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">

      {/* HEADER */}
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold mb-12">Upcoming Events</h1>

          <div className="grid md:grid-cols-3 gap-10">
            {events.map((event, i) => (
              <EventCard
                key={i}
                event={event}
                countdown={getCountdown(event.date)}
                onClick={() => setSelectedEvent(event)}
              />
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedEvent && (
            <EventModal
              event={selectedEvent}
              onClose={() => setSelectedEvent(null)}
            />
          )}
        </AnimatePresence>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

/* ----------------------- Event Card Component ---------------------- */
function EventCard({ event, countdown, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      className="bg-white cursor-pointer rounded-2xl shadow-xl overflow-hidden border border-gray-200"
    >
      <div className="relative">
        <img src={event.img} className="w-full h-48 object-cover" />

        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 bg-blue-600 text-white text-sm px-4 py-1 rounded-full shadow"
        >
          {countdown === "Event Started" ? "LIVE" : "Upcoming"}
        </motion.span>
      </div>

      <div className="p-6 space-y-3">
        <h2 className="text-2xl font-semibold">{event.title}</h2>
        <p className="text-blue-600 font-medium">
          {dayjs(event.date).format("DD MMM YYYY")}
        </p>

        <CountdownTimer date={event.date} />

        <p className="text-gray-600 mt-3 line-clamp-3">{event.desc}</p>
      </div>
    </motion.div>
  );
}

/* ----------------------- Countdown Timer ---------------------- */
function CountdownTimer({ date }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = dayjs();
      const target = dayjs(date);
      const diff = target.diff(now, "second");

      if (diff <= 0) return setTime("Event Started");

      const d = Math.floor(diff / (3600 * 24));
      const h = Math.floor((diff % (3600 * 24)) / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;

      setTime(`${d}d : ${h}h : ${m}m : ${s}s`);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [date]);

  return (
    <div className="mt-2 text-sm font-semibold text-gray-700 bg-gray-100 px-4 py-2 rounded-xl">
      ⏳ {time}
    </div>
  );
}

/* ----------------------- Event Modal Component ---------------------- */
function EventModal({ event, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden"
      >
        <img src={event.img} className="w-full h-64 object-cover" />

        <div className="p-8 space-y-4">
          <h2 className="text-3xl font-bold">{event.title}</h2>
          <p className="text-blue-600 font-medium text-lg">
            {dayjs(event.date).format("DD MMM YYYY")}
          </p>

          <p className="text-gray-700">{event.desc}</p>

          <div className="bg-gray-100 p-4 rounded-xl space-y-2">
            <p><strong>📍 Location:</strong> {event.location}</p>
            <p><strong>👥 Participants:</strong> {event.participants}</p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
