"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Crown } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D1B2A]/95 backdrop-blur-md border-b border-[#C9A84C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center shadow-lg">
              <Crown size={16} className="text-[#0D1B2A]" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-lg tracking-wide">
                Trav<span className="text-[#C9A84C]">Kings</span>
              </span>
              <span className="text-[#C9A84C]/60 text-[9px] tracking-widest uppercase font-medium -mt-0.5">
                Tours &amp; Travels
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink href="https://travkings.com" label="Home" external />
            <NavLink href="https://travkings.com/about" label="About" external />
            <NavLink href="https://travkings.com/services" label="Services" external />
            <NavLink href="https://travkings.com/holidays" label="Holidays" external />
            <NavLink href="/" label="Flights" active />
            <NavLink href="https://travkings.com/contact" label="Contact" external />
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+254700000000"
              className="flex items-center gap-1.5 text-[#C9A84C] text-sm hover:text-white transition-colors"
            >
              <Phone size={14} />
              <span>+254 700 000 000</span>
            </a>
            <Link
              href="/"
              className="gold-gradient text-[#0D1B2A] text-sm font-semibold px-4 py-2 rounded-full hover:shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0D1B2A] border-t border-[#C9A84C]/20 px-4 py-4 space-y-3">
          {["Home", "About", "Services", "Holidays", "Contact"].map((item) => (
            <a
              key={item}
              href={`https://travkings.com/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
              className="block text-gray-300 hover:text-[#C9A84C] py-2 text-sm transition-colors"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <Link
            href="/"
            className="block text-[#C9A84C] py-2 text-sm font-semibold"
            onClick={() => setOpen(false)}
          >
            Flights — Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}

function NavLink({
  href,
  label,
  active,
  external,
}: {
  href: string;
  label: string;
  active?: boolean;
  external?: boolean;
}) {
  const cls = `text-sm font-medium transition-colors ${
    active
      ? "text-[#C9A84C]"
      : "text-gray-300 hover:text-[#C9A84C]"
  }`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}
