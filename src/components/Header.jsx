"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Trees, Menu, X } from "lucide-react";

export default function Header({ onOpenSignup }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Navigation groups for cleaner structure
  const mainLinks = [
    { name: "Impact", path: "/impact" },
    { name: "Partners", path: "/partners" },
    { name: "Certificates", path: "/certificates" },
  ];

  const infoLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Events", path: "/events" },
    { name: "Team", path: "/team" },
    { name: "Donation", path: "/donation" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="w-full py-5 px-8 shadow-sm bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4">
          <div className="p-3 bg-emerald-600 text-white rounded-xl shadow-md">
            <Trees size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold">TerraNova</h1>
            <p className="text-sm text-slate-500">A Green Legacy Platform</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          
          {/* Main Links */}
          <div className="flex gap-6">
            {mainLinks.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                className="text-slate-700 hover:text-emerald-600 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Secondary / Info links */}
          <div className="flex gap-6 border-l pl-6">
            {infoLinks.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                className="text-slate-600 hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={onOpenSignup}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white shadow hover:brightness-95"
          >
            <UserPlus size={16} /> Get Started
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-4 px-4 pb-4">
          <div className="flex flex-col gap-4 text-lg">

            <span className="text-xs uppercase tracking-widest text-slate-500">
              Main
            </span>
            {mainLinks.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="text-slate-700 hover:text-emerald-600"
              >
                {item.name}
              </Link>
            ))}

            <span className="text-xs uppercase tracking-widest text-slate-500 mt-2">
              Information
            </span>
            {infoLinks.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="text-slate-600 hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}

            <button
              onClick={onOpenSignup}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white shadow hover:brightness-95"
            >
              <UserPlus size={16} /> Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
