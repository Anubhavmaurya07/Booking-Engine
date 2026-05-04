"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HolidaySearch from "@/components/HolidaySearch";
import { Plane, Hotel, Car, Camera, Star, Clock, Users, Heart, ArrowLeft, Check, MapPin } from "lucide-react";

interface Package {
  id: string;
  name: string;
  destination: string;
  emoji: string;
  tag: string;
  nights: number;
  cities: string[];
  includes: string[];
  highlights: string[];
  pricePerPerson: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  nextDeparture: string;
  badge?: string;
}

function generatePackages(dest: string, theme: string): Package[] {
  const PACKAGES = [
    { name: "Maldives Serenity Escape", destination: "Maldives", emoji: "🏝️", tag: "Beach · Luxury", nights: 5, cities: ["Malé", "North Malé Atoll"], includes: ["flights", "hotel", "transfers", "meals"], highlights: ["Overwater bungalow", "Snorkelling trips", "Sunset cruise", "Spa session"], base: 185000, orig: 220000, badge: "Bestseller" },
    { name: "Masai Mara Safari Adventure", destination: "Masai Mara", emoji: "🦁", tag: "Safari · Wildlife", nights: 4, cities: ["Nairobi", "Masai Mara"], includes: ["hotel", "transfers", "meals", "guides"], highlights: ["Game drives (x4)", "Bush dinner", "Maasai village visit", "Hot air balloon option"], base: 95000, orig: 115000, badge: "Local Favourite" },
    { name: "Dubai Glamour & Desert", destination: "Dubai", emoji: "🌆", tag: "City · Desert", nights: 6, cities: ["Dubai", "Abu Dhabi"], includes: ["flights", "hotel", "transfers", "city tour"], highlights: ["Burj Khalifa visit", "Desert safari", "Dhow cruise dinner", "City tour"], base: 145000, orig: 175000, badge: "Popular" },
    { name: "Zanzibar Beach Bliss", destination: "Zanzibar", emoji: "🏖️", tag: "Beach · Relaxation", nights: 5, cities: ["Stone Town", "Nungwi"], includes: ["flights", "hotel", "transfers"], highlights: ["Stone Town tour", "Snorkelling at Mnemba", "Spice farm tour", "Sunset dhow"], base: 78000, orig: 95000 },
    { name: "Europe Grand Explorer", destination: "Europe", emoji: "🗼", tag: "Culture · Multi-city", nights: 10, cities: ["Paris", "Rome", "Barcelona"], includes: ["flights", "hotels", "transfers", "guided tours"], highlights: ["Eiffel Tower", "Colosseum", "Sagrada Familia", "Canal cruise"], base: 320000, orig: 390000, badge: "Premium" },
    { name: "Seychelles Luxury Retreat", destination: "Seychelles", emoji: "🐠", tag: "Beach · Honeymoon", nights: 7, cities: ["Mahé", "Praslin", "La Digue"], includes: ["flights", "resort", "transfers", "meals"], highlights: ["Private beach access", "Island hopping", "Snorkelling tour", "Couples spa"], base: 260000, orig: 310000, badge: "Honeymoon Pick" },
  ];

  return PACKAGES.map((p, i) => ({
    id: `PKG${i}${Date.now()}`,
    ...p,
    pricePerPerson: p.base,
    originalPrice: p.orig,
    rating: 4.2 + Math.random() * 0.7,
    reviews: 80 + Math.floor(Math.random() * 300),
    nextDeparture: (() => { const d = new Date(); d.setDate(d.getDate() + 14 + i * 7); return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); })(),
  }));
}

const INCLUDE_ICONS: Record<string, { icon: React.ElementType; label: string }> = {
  flights:   { icon: Plane,  label: "Flights" },
  hotel:     { icon: Hotel,  label: "Hotel" },
  resort:    { icon: Hotel,  label: "Resort" },
  transfers: { icon: Car,    label: "Transfers" },
  meals:     { icon: Camera, label: "Meals" },
  guides:    { icon: Users,  label: "Guides" },
  "city tour": { icon: MapPin, label: "City Tour" },
  "guided tours": { icon: Camera, label: "Tours" },
  hotels:    { icon: Hotel,  label: "Hotels" },
};

function PackageCard({ pkg, adults, children, onBook }: { pkg: Package; adults: number; children: number; onBook: () => void }) {
  const [saved, setSaved] = useState(false);
  const totalPax = adults + children;
  const discount = Math.round((1 - pkg.pricePerPerson / pkg.originalPrice) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#C9A84C]/20 transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-[#0D1B2A] to-[#1A2F45] flex items-center justify-center relative">
        <span className="text-8xl">{pkg.emoji}</span>
        {pkg.badge && <span className="absolute top-3 left-3 bg-[#C9A84C] text-[#0D1B2A] text-[10px] font-bold px-2.5 py-1 rounded-full">{pkg.badge}</span>}
        {discount > 0 && <span className="absolute top-3 right-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{discount}% OFF</span>}
        <button onClick={() => setSaved(!saved)} className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
          <Heart size={13} className={saved ? "fill-red-400 text-red-400" : "text-white"} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-bold text-[#0D1B2A] text-base leading-tight">{pkg.name}</h3>
            <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
              <MapPin size={10} /> {pkg.cities.join(" → ")}
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-gray-300 text-xs line-through">KES {pkg.originalPrice.toLocaleString()}</div>
            <div className="text-[#C9A84C] font-bold text-lg">KES {pkg.pricePerPerson.toLocaleString()}</div>
            <div className="text-gray-400 text-xs">per person</div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1"><Clock size={10} /> {pkg.nights} nights</span>
          <span className="flex items-center gap-1"><Star size={10} className="text-[#C9A84C] fill-[#C9A84C]" /> {pkg.rating.toFixed(1)} ({pkg.reviews})</span>
          <span className="text-[#C9A84C] font-medium">Next: {pkg.nextDeparture}</span>
        </div>

        {/* Includes */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {pkg.includes.map((inc) => {
            const { icon: Icon, label } = INCLUDE_ICONS[inc] ?? { icon: Check, label: inc };
            return (
              <span key={inc} className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                <Icon size={9} /> {label}
              </span>
            );
          })}
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-1 mb-4">
          {pkg.highlights.slice(0, 4).map((h) => (
            <div key={h} className="flex items-center gap-1 text-xs text-gray-500">
              <span className="text-[#C9A84C]">✓</span> {h}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          {totalPax > 0 && (
            <div className="text-xs text-gray-500">
              Total for {totalPax}: <span className="font-bold text-[#0D1B2A]">KES {(pkg.pricePerPerson * totalPax).toLocaleString()}</span>
            </div>
          )}
          <button onClick={onBook} className="ml-auto gold-gradient text-[#0D1B2A] font-bold px-5 py-2 rounded-xl text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all">
            View Package
          </button>
        </div>
      </div>
    </div>
  );
}

function HolidaysContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("Popular");
  const [filterTag, setFilterTag] = useState("All");

  const destination = searchParams.get("destination") ?? "Any";
  const from = searchParams.get("from") ?? "Nairobi";
  const adults = Number(searchParams.get("adults") ?? 2);
  const children = Number(searchParams.get("children") ?? 0);
  const budget = searchParams.get("budget") ?? "Any Budget";
  const theme = searchParams.get("theme") ?? "All";

  const TAGS = ["All", "Beach", "Safari", "City", "Culture", "Honeymoon", "Adventure"];

  useEffect(() => {
    setLoading(true);
    setTimeout(() => { setPackages(generatePackages(destination, theme)); setLoading(false); }, 1100);
  }, [destination, theme]);

  const sorted = [...packages]
    .filter((p) => filterTag === "All" || p.tag.includes(filterTag))
    .sort((a, b) => {
      if (sortBy === "Price: Low") return a.pricePerPerson - b.pricePerPerson;
      if (sortBy === "Price: High") return b.pricePerPerson - a.pricePerPerson;
      if (sortBy === "Duration") return b.nights - a.nights;
      return b.rating - a.rating;
    });

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />
      <div className="bg-[#0D1B2A] pt-16 pb-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-sm flex-wrap">
            <button onClick={() => router.back()} className="flex items-center gap-1 text-gray-400 hover:text-white"><ArrowLeft size={14} /> Back</button>
            <span className="text-white font-semibold">Holiday Packages</span>
            {destination !== "Any" && <><span className="text-gray-500">·</span><span className="text-gray-400">{destination}</span></>}
            <span className="text-gray-500">·</span><span className="text-gray-400">From {from} · {adults + children} traveller{adults + children > 1 ? "s" : ""}</span>
            {budget !== "Any Budget" && <><span className="text-gray-500">·</span><span className="text-[#C9A84C] text-xs">{budget}</span></>}
          </div>
          <HolidaySearch />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div className="text-sm text-gray-600">
            {loading ? <span className="animate-pulse">Finding packages...</span> : <span><span className="font-bold text-[#0D1B2A]">{sorted.length}</span> packages available</span>}
          </div>
          <div className="flex gap-2 flex-wrap">
            {TAGS.map((t) => (
              <button key={t} onClick={() => setFilterTag(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filterTag === t ? "gold-gradient text-[#0D1B2A]" : "bg-white border border-gray-200 text-gray-600 hover:border-[#C9A84C]/30"}`}>
                {t}
              </button>
            ))}
            {["Popular", "Price: Low", "Price: High", "Duration"].map((opt) => (
              <button key={opt} onClick={() => setSortBy(opt)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sortBy === opt ? "bg-[#0D1B2A] text-white" : "bg-white border border-gray-200 text-gray-600"}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <div key={i} className="bg-white rounded-2xl h-80 border border-gray-100 animate-pulse" />)
          ) : (
            sorted.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} adults={adults} children={children} onBook={() => router.push("/")} />)
          )}
        </div>
      </div>
    </main>
  );
}

export default function HolidaysPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="text-gray-400">Loading packages...</span></div>}>
      <HolidaysContent />
    </Suspense>
  );
}
