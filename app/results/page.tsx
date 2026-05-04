"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import FlightSearch from "@/components/FlightSearch";
import {
  Plane,
  Filter,
  ChevronDown,
  Clock,
  Wifi,
  Zap,
  Star,
  SlidersHorizontal,
  ArrowUpDown,
  Luggage,
  Utensils,
  X,
  Check,
} from "lucide-react";

interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  logo: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: number;
  stopCity?: string;
  price: number;
  priceFormatted: string;
  cabin: string;
  aircraft: string;
  amenities: string[];
  rating: number;
  seats: number;
  refundable: boolean;
  baggage: string;
  flightNumber: string;
}

function generateFlights(from: string, to: string, cabin: string): Flight[] {
  const airlines = [
    { name: "Kenya Airways", code: "KQ", logo: "KQ" },
    { name: "Emirates", code: "EK", logo: "EK" },
    { name: "Qatar Airways", code: "QR", logo: "QR" },
    { name: "Ethiopian Airlines", code: "ET", logo: "ET" },
    { name: "Turkish Airlines", code: "TK", logo: "TK" },
    { name: "Air France", code: "AF", logo: "AF" },
    { name: "British Airways", code: "BA", logo: "BA" },
    { name: "Lufthansa", code: "LH", logo: "LH" },
  ];

  const cabinMultiplier = { Economy: 1, "Premium Economy": 1.8, Business: 3.5, "First Class": 6 }[cabin] ?? 1;
  const basePrice = 35000 + Math.random() * 60000;

  return airlines.slice(0, 6).map((airline, i) => {
    const depHour = 6 + i * 3;
    const durationHours = 4 + Math.floor(Math.random() * 8);
    const durationMins = Math.floor(Math.random() * 60);
    const arrHour = (depHour + durationHours) % 24;
    const stops = i < 2 ? 0 : i < 4 ? 1 : Math.random() > 0.5 ? 1 : 0;
    const price = Math.round(basePrice * cabinMultiplier * (0.85 + i * 0.08));

    return {
      id: `FL${airline.code}${i}${Date.now()}`,
      airline: airline.name,
      airlineCode: airline.code,
      logo: airline.logo,
      departure: `${String(depHour).padStart(2, "0")}:${i % 2 === 0 ? "00" : "30"}`,
      arrival: `${String(arrHour).padStart(2, "0")}:${i % 2 === 0 ? "30" : "00"}`,
      duration: `${durationHours}h ${durationMins}m`,
      stops,
      stopCity: stops > 0 ? ["DXB", "ADD", "IST", "DOH"][Math.floor(Math.random() * 4)] : undefined,
      price,
      priceFormatted: `KES ${price.toLocaleString()}`,
      cabin,
      aircraft: ["Boeing 787", "Airbus A350", "Boeing 777", "Airbus A380"][i % 4],
      amenities: [
        ...(stops === 0 ? ["wifi"] : []),
        ...(cabin !== "Economy" ? ["meals", "entertainment"] : ["meals"]),
        "usb",
      ],
      rating: 3.5 + Math.random() * 1.5,
      seats: Math.floor(Math.random() * 8) + 1,
      refundable: i % 3 === 0,
      baggage: cabin === "Economy" ? "23kg" : cabin === "Business" ? "32kg×2" : "32kg×3",
      flightNumber: `${airline.code}${100 + i * 37}`,
    };
  });
}

const STOP_OPTIONS = ["Any", "Non-stop", "1 Stop", "2+ Stops"];
const SORT_OPTIONS = ["Cheapest", "Fastest", "Best", "Departure"];

function AirlineLogo({ code, name }: { code: string; name: string }) {
  const colors: Record<string, string> = {
    KQ: "#004B87", EK: "#C41230", QR: "#5C0632",
    ET: "#009A44", TK: "#E30A17", AF: "#002395",
    BA: "#075AAA", LH: "#05164D",
  };
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
      style={{ backgroundColor: colors[code] ?? "#0D1B2A" }}
      title={name}
    >
      {code}
    </div>
  );
}

function FlightCard({ flight, onSelect }: { flight: Flight; onSelect: (f: Flight) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#C9A84C]/20 transition-all duration-300 overflow-hidden">
      <div className="p-5">
        <div className="flex items-center gap-4">
          <AirlineLogo code={flight.airlineCode} name={flight.airline} />

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {/* Times */}
              <div className="flex items-center gap-4 flex-1">
                <div>
                  <div className="text-xl font-bold text-[#0D1B2A]">{flight.departure}</div>
                  <div className="text-xs text-gray-400">{flight.airline}</div>
                </div>
                <div className="flex-1 flex flex-col items-center gap-1 px-2">
                  <div className="text-xs text-gray-400">{flight.duration}</div>
                  <div className="w-full flex items-center gap-1">
                    <div className="flex-1 h-px bg-gray-200" />
                    <Plane size={12} className="text-[#C9A84C] rotate-90" />
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>
                  <div className="text-xs text-center">
                    {flight.stops === 0 ? (
                      <span className="text-emerald-500 font-medium">Non-stop</span>
                    ) : (
                      <span className="text-amber-500 font-medium">
                        {flight.stops} stop{flight.stops > 1 ? "s" : ""}{flight.stopCity ? ` · ${flight.stopCity}` : ""}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-[#0D1B2A]">{flight.arrival}</div>
                  <div className="text-xs text-gray-400">{flight.aircraft}</div>
                </div>
              </div>

              {/* Price */}
              <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1 sm:min-w-[140px]">
                <div>
                  <div className="text-2xl font-bold text-[#C9A84C]">{flight.priceFormatted}</div>
                  <div className="text-xs text-gray-400 text-right">per person</div>
                </div>
                <button
                  onClick={() => onSelect(flight)}
                  className="gold-gradient text-[#0D1B2A] font-bold px-5 py-2 rounded-xl text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all whitespace-nowrap"
                >
                  Select
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tags row */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {flight.refundable && (
            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <Check size={10} /> Refundable
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
            <Luggage size={10} /> {flight.baggage}
          </span>
          {flight.amenities.includes("wifi") && (
            <span className="flex items-center gap-1 text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
              <Wifi size={10} /> Wi-Fi
            </span>
          )}
          {flight.amenities.includes("meals") && (
            <span className="flex items-center gap-1 text-xs text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">
              <Utensils size={10} /> Meals
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-[#C9A84C] bg-[#C9A84C]/10 px-2 py-0.5 rounded-full ml-auto">
            <Star size={10} fill="#C9A84C" /> {flight.rating.toFixed(1)}
          </span>
          <span className="text-xs text-red-500 font-medium">
            {flight.seats} seat{flight.seats > 1 ? "s" : ""} left
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-[#C9A84C] hover:underline flex items-center gap-0.5"
          >
            Details <ChevronDown size={11} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-gray-400 text-xs mb-1">Flight No.</div>
              <div className="text-[#0D1B2A] font-semibold">{flight.flightNumber}</div>
            </div>
            <div>
              <div className="text-gray-400 text-xs mb-1">Aircraft</div>
              <div className="text-[#0D1B2A] font-semibold">{flight.aircraft}</div>
            </div>
            <div>
              <div className="text-gray-400 text-xs mb-1">Cabin</div>
              <div className="text-[#0D1B2A] font-semibold">{flight.cabin}</div>
            </div>
            <div>
              <div className="text-gray-400 text-xs mb-1">Baggage</div>
              <div className="text-[#0D1B2A] font-semibold">{flight.baggage}</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {flight.amenities.map((a) => (
              <span key={a} className="text-xs text-gray-500 capitalize px-3 py-1 bg-white rounded-full border border-gray-200">
                {a}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("Cheapest");
  const [filterStops, setFilterStops] = useState("Any");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const from = searchParams.get("from") ?? "NBO";
  const to = searchParams.get("to") ?? "DXB";
  const fromCity = searchParams.get("fromCity") ?? "Nairobi";
  const toCity = searchParams.get("toCity") ?? "Dubai";
  const departure = searchParams.get("departure") ?? "";
  const returnDate = searchParams.get("return") ?? "";
  const adults = Number(searchParams.get("adults") ?? 1);
  const children = Number(searchParams.get("children") ?? 0);
  const infants = Number(searchParams.get("infants") ?? 0);
  const cabin = searchParams.get("cabin") ?? "Economy";
  const tripType = searchParams.get("tripType") ?? "round-trip";
  const totalPax = adults + children + infants;

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setFlights(generateFlights(from, to, cabin));
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [from, to, cabin]);

  const sorted = [...flights]
    .filter((f) => {
      if (filterStops === "Non-stop") return f.stops === 0;
      if (filterStops === "1 Stop") return f.stops === 1;
      if (filterStops === "2+ Stops") return f.stops >= 2;
      return true;
    })
    .filter((f) => f.price <= maxPrice)
    .sort((a, b) => {
      if (sortBy === "Cheapest") return a.price - b.price;
      if (sortBy === "Fastest") return a.duration.localeCompare(b.duration);
      if (sortBy === "Departure") return a.departure.localeCompare(b.departure);
      return b.rating - a.rating;
    });

  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    const params = new URLSearchParams({
      flightId: flight.id,
      airline: flight.airline,
      from,
      fromCity,
      to,
      toCity,
      departure,
      return: returnDate,
      adults: String(adults),
      children: String(children),
      infants: String(infants),
      cabin,
      tripType,
      price: String(flight.price),
      flightNumber: flight.flightNumber,
      dep: flight.departure,
      arr: flight.arrival,
      duration: flight.duration,
      stops: String(flight.stops),
    });
    router.push(`/booking?${params.toString()}`);
  };

  const formatDate = (d: string) => {
    if (!d) return "";
    try {
      return new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    } catch {
      return d;
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />

      {/* Search bar (sticky) */}
      <div className="bg-[#0D1B2A] pt-16 pb-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="text-white font-semibold">{fromCity}</span>
            <Plane size={14} className="text-[#C9A84C] rotate-90" />
            <span className="text-white font-semibold">{toCity}</span>
            <span className="text-gray-500 mx-1">·</span>
            <span className="text-gray-400">{formatDate(departure)}</span>
            {tripType !== "one-way" && returnDate && (
              <>
                <span className="text-gray-500">→</span>
                <span className="text-gray-400">{formatDate(returnDate)}</span>
              </>
            )}
            <span className="text-gray-500 mx-1">·</span>
            <span className="text-gray-400">{totalPax} pax · {cabin}</span>
          </div>
          <FlightSearch />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Sort + Filter bar */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="text-sm text-gray-600">
            {loading ? (
              <span className="animate-pulse">Searching flights...</span>
            ) : (
              <span>
                <span className="font-bold text-[#0D1B2A]">{sorted.length}</span> flights found ·{" "}
                <span className="text-[#C9A84C] font-semibold">
                  from {sorted[0]?.priceFormatted ?? "—"}
                </span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Stop filters */}
            <div className="flex gap-1">
              {STOP_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setFilterStops(opt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    filterStops === opt
                      ? "gold-gradient text-[#0D1B2A]"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-[#C9A84C]/30"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex gap-1">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSortBy(opt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                    sortBy === opt
                      ? "bg-[#0D1B2A] text-white"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <ArrowUpDown size={10} />
                  {opt}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-xs font-medium hover:border-[#C9A84C]/30"
            >
              <SlidersHorizontal size={12} />
              Filters
            </button>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#0D1B2A] flex items-center gap-2">
                <Filter size={15} className="text-[#C9A84C]" />
                Filters
              </h3>
              <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Max Price: <span className="text-[#C9A84C]">KES {maxPrice.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min={30000}
                max={200000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full mt-2 accent-[#C9A84C]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>KES 30,000</span>
                <span>KES 200,000</span>
              </div>
            </div>
          </div>
        )}

        {/* Flight list */}
        <div className="space-y-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                  <div className="w-28 space-y-2">
                    <div className="h-6 bg-gray-200 rounded" />
                    <div className="h-8 bg-gray-100 rounded" />
                  </div>
                </div>
              </div>
            ))
          ) : sorted.length === 0 ? (
            <div className="text-center py-16">
              <Plane size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-500">No flights match your filters</h3>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or search criteria</p>
            </div>
          ) : (
            sorted.map((flight) => (
              <FlightCard key={flight.id} flight={flight} onSelect={handleSelectFlight} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8F6F0]">
          <div className="text-center">
            <Plane size={40} className="text-[#C9A84C] mx-auto mb-3 animate-bounce" />
            <p className="text-gray-500">Loading results...</p>
          </div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
