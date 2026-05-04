"use client";

import { useState } from "react";
import ServiceTabs, { ServiceType } from "@/components/ServiceTabs";
import FlightSearch from "@/components/FlightSearch";
import HotelSearch from "@/components/HotelSearch";
import CabSearch from "@/components/CabSearch";
import VisaSearch from "@/components/VisaSearch";
import HolidaySearch from "@/components/HolidaySearch";

const HERO_COPY: Record<ServiceType, { headline: string; sub: string; badge: string }> = {
  flights:  { headline: "Fly with Excellence",          sub: "Book flights across 500+ airlines with the best fares and expert support.", badge: "Flight Booking Engine" },
  hotels:   { headline: "Stay in Style",                sub: "Discover handpicked hotels, resorts, and villas at unbeatable rates worldwide.", badge: "Hotel Reservations" },
  cabs:     { headline: "Ride in Comfort",              sub: "Book reliable airport transfers, city rides, and outstation cabs instantly.", badge: "Cab & Transfer Booking" },
  visa:     { headline: "Visa Made Simple",             sub: "Expert visa assistance for 100+ countries — fast, reliable, hassle-free.", badge: "Visa Services" },
  holidays: { headline: "Dream Holidays Await",         sub: "Fully curated holiday packages — flights, hotel, transfers & tours included.", badge: "Holiday Packages" },
};

const STATS = [
  { value: "500+", label: "Airlines" },
  { value: "10K+", label: "Hotels" },
  { value: "100+", label: "Visa Countries" },
  { value: "50K+", label: "Happy Travellers" },
];

export default function HomeHero() {
  const [service, setService] = useState<ServiceType>("flights");
  const copy = HERO_COPY[service];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0D1B2A 0%, #1A2F45 40%, #0D1B2A 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#C9A84C]/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#C9A84C]/5 blur-3xl" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Badge + headline */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase">{copy.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-3 transition-all duration-300">
            {copy.headline.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-[#C9A84C]">{copy.headline.split(" ").slice(-1)[0]}</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">{copy.sub}</p>
        </div>

        {/* Service switcher + active form */}
        <div className="max-w-5xl mx-auto">
          <ServiceTabs active={service} onChange={setService} />
          <div className="transition-all duration-200">
            {service === "flights"  && <FlightSearch />}
            {service === "hotels"   && <HotelSearch />}
            {service === "cabs"     && <CabSearch />}
            {service === "visa"     && <VisaSearch />}
            {service === "holidays" && <HolidaySearch />}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-[#C9A84C]">{s.value}</div>
              <div className="text-gray-400 text-xs sm:text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F8F6F0" />
        </svg>
      </div>
    </section>
  );
}
