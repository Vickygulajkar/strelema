import React from "react";
import { Link, useNavigate } from "react-router-dom";

const links = [
  { href: "#home", label: "Desitnations" },
  { href: "#services", label: "Hotels" },
  { href: "#destinations", label: "Flights" },
  { href: "#steps", label: "Bookings" },
];

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur ">
      <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span
            className="font-normal text-[40px] leading-[100%] tracking-[0] group-hover:text-blue-600 transition-colors"
            style={{ fontFamily: 'DynaPuff, system-ui, serif' }}
          >
            Travel.ly
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-gray-600 hover:text-gray-900 transition-colors">
              {l.label}
            </a>
          ))}
          <Link to="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Login</Link>
          <Link to="/login" className="px-4 py-2 rounded-md border text-[#212832] hover:bg-blue-700 hover:text-white transition-colors">Sign Up</Link>
        </nav>
      </div>
    </header>
  );
}
