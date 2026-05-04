"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import CabSearch from "@/components/CabSearch";
import { Car, Users, Briefcase, Star, Wifi, AirVent, ArrowLeft, Check } from "lucide-react";

interface Cab {
  id: string;
  type: string;
  model: string;
  emoji: string;
  capacity: number;
  luggage: number;
  price: number;
  duration: string;
  distance: string;
  rating: number;
  reviews: number;
  amenities: string[];
  tag?: string;
  driver?: string;
}

function generateCabs(pickup: string, dropoff: string): Cab[] {
  const types = [
    { type: "Economy", model: "Toyota Vitz / Similar", emoji: "🚗", capacity: 4, luggage: 2, base: 2500, duration: "45–55 min", amenities: ["ac"] },
    { type: "Sedan", model: "Toyota Corolla / Similar", emoji: "🚙", capacity: 4, luggage: 3, base: 3800, duration: "40–50 min", amenities: ["ac", "wifi"], tag: "Popular" },
    { type: "SUV", model: "Toyota Prado / Similar", emoji: "🚙", capacity: 6, luggage: 5, base: 5500, duration: "40–50 min", amenities: ["ac", "wifi", "water"], tag: "Bestseller" },
    { type: "Luxury", model: "Mercedes E-Class / Similar", emoji: "🏎️", capacity: 4, luggage: 3, base: 9000, duration: "38–45 min", amenities: ["ac", "wifi", "water", "newspaper"], tag: "Premium" },
    { type: "Van / Minibus", model: "Toyota Hiace / Similar", emoji: "🚐", capacity: 12, luggage: 10, base: 7500, duration: "45–60 min", amenities: ["ac"] },
    { type: "VIP Limousine", model: "Mercedes S-Class / Limo", emoji: "🚘", capacity: 4, luggage: 3, base: 15000, duration: "38–45 min", amenities: ["ac", "wifi", "water", "newspaper", "tv"], tag: "VIP" },
  ];
  return types.map((t, i) => ({
    id: `CAB${i}${Date.now()}`,
    ...t,
    price: t.base + Math.floor(Math.random() * 500),
    distance: `${45 + Math.floor(Math.random() * 20)} km`,
    rating: 4.0 + Math.random() * 0.9,
    reviews: 80 + Math.floor(Math.random() * 400),
    driver: ["James K.", "Sarah M.", "Ali H.", "Grace N.", "Peter O.", "Amina W."][i],
  }));
}

const AMENITY_MAP: Record<string, { icon: React.ElementType; label: string }> = {
  ac:        { icon: AirVent, label: "A/C" },
  wifi:      { icon: Wifi, label: "Wi-Fi" },
  water:     { icon: Check, label: "Water" },
  newspaper: { icon: Check, label: "Newspaper" },
  tv:        { icon: Check, label: "TV" },
};

function CabCard({ cab, onBook }: { cab: Cab; onBook: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#C9A84C]/20 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-44 h-36 sm:h-auto bg-gradient-to-br from-[#0D1B2A] to-[#1A2F45] flex flex-col items-center justify-center shrink-0 relative gap-2">
          <span className="text-5xl">{cab.emoji}</span>
          <span className="text-white text-xs font-semibold">{cab.type}</span>
          {cab.tag && <span className="absolute top-2 left-2 bg-[#C9A84C] text-[#0D1B2A] text-[10px] font-bold px-2 py-0.5 rounded-full">{cab.tag}</span>}
        </div>
        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-[#0D1B2A] text-base">{cab.model}</h3>
              <div className="flex items-center gap-1 mt-1">
                <Star size={11} className="text-[#C9A84C] fill-[#C9A84C]" />
                <span className="text-sm font-semibold text-[#0D1B2A]">{cab.rating.toFixed(1)}</span>
                <span className="text-gray-400 text-xs">({cab.reviews} rides)</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[#C9A84C] font-bold text-xl">KES {cab.price.toLocaleString()}</div>
              <div className="text-gray-400 text-xs">fixed price</div>
            </div>
          </div>

          <div className="flex gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Users size={11} /> Up to {cab.capacity} pax</span>
            <span className="flex items-center gap-1"><Briefcase size={11} /> {cab.luggage} bags</span>
            <span className="flex items-center gap-1"><Car size={11} /> {cab.distance} · {cab.duration}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {cab.amenities.map((a) => {
              const { icon: Icon, label } = AMENITY_MAP[a] ?? { icon: Check, label: a };
              return (
                <span key={a} className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
                  <Icon size={10} /> {label}
                </span>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <span className="text-xs text-gray-400">Driver: <span className="text-[#0D1B2A] font-medium">{cab.driver}</span></span>
            <button onClick={onBook} className="gold-gradient text-[#0D1B2A] font-bold px-5 py-2 rounded-xl text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all">
              Book Cab
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CabsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [cabs, setCabs] = useState<Cab[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("Recommended");

  const pickup = searchParams.get("pickup") ?? "Nairobi";
  const dropoff = searchParams.get("dropoff") ?? "Mombasa";
  const date = searchParams.get("date") ?? "";
  const time = searchParams.get("time") ?? "";
  const cabType = searchParams.get("cabType") ?? "economy";
  const passengers = searchParams.get("passengers") ?? "2";

  const formatDate = (d: string) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }); } catch { return d; } };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => { setCabs(generateCabs(pickup, dropoff)); setLoading(false); }, 1000);
  }, [pickup, dropoff]);

  const sorted = [...cabs].sort((a, b) => {
    if (sortBy === "Price: Low") return a.price - b.price;
    if (sortBy === "Price: High") return b.price - a.price;
    if (sortBy === "Rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />
      <div className="bg-[#0D1B2A] pt-16 pb-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-sm flex-wrap">
            <button onClick={() => router.back()} className="flex items-center gap-1 text-gray-400 hover:text-white"><ArrowLeft size={14} /> Back</button>
            <Car size={14} className="text-[#C9A84C]" />
            <span className="text-white font-semibold">{pickup} → {dropoff}</span>
            {date && <><span className="text-gray-500">·</span><span className="text-gray-400">{formatDate(date)} {time}</span></>}
            <span className="text-gray-500">·</span><span className="text-gray-400">{passengers} passenger{Number(passengers) > 1 ? "s" : ""}</span>
          </div>
          <CabSearch />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div className="text-sm text-gray-600">
            {loading ? <span className="animate-pulse">Finding cabs...</span> : <span><span className="font-bold text-[#0D1B2A]">{sorted.length}</span> cabs available · {pickup} → {dropoff}</span>}
          </div>
          <div className="flex gap-2">
            {["Recommended", "Price: Low", "Price: High", "Rating"].map((opt) => (
              <button key={opt} onClick={() => setSortBy(opt)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sortBy === opt ? "bg-[#0D1B2A] text-white" : "bg-white border border-gray-200 text-gray-600"}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {loading ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-white rounded-2xl h-36 border border-gray-100 animate-pulse" />) : (
            sorted.map((cab) => <CabCard key={cab.id} cab={cab} onBook={() => router.push("/")} />)
          )}
        </div>
      </div>
    </main>
  );
}

export default function CabsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="text-gray-400">Loading cabs...</span></div>}>
      <CabsContent />
    </Suspense>
  );
}
