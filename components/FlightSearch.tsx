"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Plane,
  ArrowLeftRight,
  Calendar,
  Users,
  ChevronDown,
  Search,
  MapPin,
  X,
} from "lucide-react";

const AIRPORTS = [
  { code: "NBO", city: "Nairobi", country: "Kenya", name: "Jomo Kenyatta International" },
  { code: "MBA", city: "Mombasa", country: "Kenya", name: "Moi International Airport" },
  { code: "KIS", city: "Kisumu", country: "Kenya", name: "Kisumu International Airport" },
  { code: "JRO", city: "Kilimanjaro", country: "Tanzania", name: "Kilimanjaro International Airport" },
  { code: "DAR", city: "Dar es Salaam", country: "Tanzania", name: "Julius Nyerere International" },
  { code: "ADD", city: "Addis Ababa", country: "Ethiopia", name: "Bole International Airport" },
  { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai International Airport" },
  { code: "LHR", city: "London", country: "UK", name: "Heathrow Airport" },
  { code: "CDG", city: "Paris", country: "France", name: "Charles de Gaulle Airport" },
  { code: "JFK", city: "New York", country: "USA", name: "John F. Kennedy International" },
  { code: "SIN", city: "Singapore", country: "Singapore", name: "Changi Airport" },
  { code: "DBA", city: "Dubai", country: "UAE", name: "Dubai World Central" },
  { code: "AMS", city: "Amsterdam", country: "Netherlands", name: "Schiphol Airport" },
  { code: "FRA", city: "Frankfurt", country: "Germany", name: "Frankfurt Airport" },
  { code: "IST", city: "Istanbul", country: "Turkey", name: "Istanbul Airport" },
  { code: "CAI", city: "Cairo", country: "Egypt", name: "Cairo International Airport" },
  { code: "JNB", city: "Johannesburg", country: "South Africa", name: "OR Tambo International" },
  { code: "CPT", city: "Cape Town", country: "South Africa", name: "Cape Town International" },
  { code: "LOS", city: "Lagos", country: "Nigeria", name: "Murtala Muhammed International" },
  { code: "ACC", city: "Accra", country: "Ghana", name: "Kotoka International Airport" },
  { code: "BKK", city: "Bangkok", country: "Thailand", name: "Suvarnabhumi Airport" },
  { code: "KUL", city: "Kuala Lumpur", country: "Malaysia", name: "KLIA Airport" },
];

const CABIN_CLASSES = ["Economy", "Premium Economy", "Business", "First Class"];

type TripType = "one-way" | "round-trip" | "multi-city";

interface Passengers {
  adults: number;
  children: number;
  infants: number;
}

interface AirportDropdownProps {
  value: string;
  onChange: (code: string, city: string) => void;
  placeholder: string;
  label: string;
  exclude?: string;
}

function AirportDropdown({ value, onChange, placeholder, label, exclude }: AirportDropdownProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = AIRPORTS.filter(
    (a) =>
      a.code !== exclude &&
      (a.city.toLowerCase().includes(query.toLowerCase()) ||
        a.code.toLowerCase().includes(query.toLowerCase()) ||
        a.country.toLowerCase().includes(query.toLowerCase()) ||
        a.name.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 8);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = AIRPORTS.find((a) => a.code === value);

  return (
    <div ref={ref} className="relative flex-1 min-w-0">
      <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <div
        className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 cursor-text hover:border-[#C9A84C]/50 transition-colors"
        onClick={() => { setOpen(true); }}
      >
        <MapPin size={15} className="text-[#C9A84C] shrink-0" />
        <div className="flex-1 min-w-0">
          {selected && !open ? (
            <div>
              <div className="text-white font-bold text-lg leading-tight">{selected.code}</div>
              <div className="text-gray-400 text-xs truncate">{selected.city}, {selected.country}</div>
            </div>
          ) : (
            <input
              className="w-full bg-transparent text-white text-sm outline-none placeholder:text-gray-500"
              placeholder={placeholder}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => { setQuery(""); setOpen(true); }}
              autoComplete="off"
            />
          )}
        </div>
        {value && (
          <button
            onClick={(e) => { e.stopPropagation(); setQuery(""); onChange("", ""); setOpen(false); }}
            className="text-gray-500 hover:text-white"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-white/10">
            <input
              className="w-full bg-transparent text-white text-sm outline-none placeholder:text-gray-500"
              placeholder="Search airports..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <div className="max-h-64 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-gray-500 text-sm">No airports found</div>
            ) : (
              filtered.map((airport) => (
                <button
                  key={airport.code}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#C9A84C]/10 transition-colors text-left"
                  onClick={() => {
                    onChange(airport.code, airport.city);
                    setQuery(airport.code);
                    setOpen(false);
                  }}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0D1B2A] flex items-center justify-center shrink-0">
                    <span className="text-[#C9A84C] font-bold text-xs">{airport.code}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-white text-sm font-medium truncate">{airport.city}</div>
                    <div className="text-gray-400 text-xs truncate">{airport.name}</div>
                    <div className="text-[#C9A84C]/70 text-xs">{airport.country}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PassengerDropdown({
  passengers,
  onChange,
}: {
  passengers: Passengers;
  onChange: (p: Passengers) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const total = passengers.adults + passengers.children + passengers.infants;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const adjust = (key: keyof Passengers, delta: number) => {
    const next = { ...passengers, [key]: Math.max(key === "adults" ? 1 : 0, passengers[key] + delta) };
    if (next.adults + next.children + next.infants <= 9) onChange(next);
  };

  return (
    <div ref={ref} className="relative">
      <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">
        Passengers
      </label>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full"
      >
        <Users size={15} className="text-[#C9A84C] shrink-0" />
        <div className="flex-1 text-left">
          <div className="text-white text-sm font-semibold">
            {total} {total === 1 ? "Passenger" : "Passengers"}
          </div>
          <div className="text-gray-400 text-xs">
            {passengers.adults}A{passengers.children > 0 ? ` · ${passengers.children}C` : ""}{passengers.infants > 0 ? ` · ${passengers.infants}I` : ""}
          </div>
        </div>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 p-4 space-y-4">
          {(["adults", "children", "infants"] as const).map((key) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <div className="text-white text-sm font-medium capitalize">{key}</div>
                <div className="text-gray-400 text-xs">
                  {key === "adults" ? "12+ years" : key === "children" ? "2–11 years" : "Under 2 years"}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => adjust(key, -1)}
                  className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors text-sm font-bold flex items-center justify-center"
                >
                  −
                </button>
                <span className="text-white w-4 text-center text-sm font-semibold">{passengers[key]}</span>
                <button
                  onClick={() => adjust(key, 1)}
                  className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors text-sm font-bold flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <div className="pt-2 border-t border-white/10">
            <p className="text-gray-500 text-xs">Maximum 9 passengers per booking</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-full gold-gradient text-[#0D1B2A] text-sm font-semibold py-2 rounded-lg"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

export default function FlightSearch() {
  const router = useRouter();
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [fromCode, setFromCode] = useState("NBO");
  const [fromCity, setFromCity] = useState("Nairobi");
  const [toCode, setToCode] = useState("DXB");
  const [toCity, setToCity] = useState("Dubai");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState<Passengers>({ adults: 1, children: 0, infants: 0 });
  const [cabin, setCabin] = useState("Economy");
  const [cabinOpen, setCabinOpen] = useState(false);
  const cabinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    const dep = new Date(today);
    dep.setDate(today.getDate() + 7);
    const ret = new Date(today);
    ret.setDate(today.getDate() + 14);
    setDeparture(dep.toISOString().split("T")[0]);
    setReturnDate(ret.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (cabinRef.current && !cabinRef.current.contains(e.target as Node)) setCabinOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const swapAirports = () => {
    setFromCode(toCode);
    setFromCity(toCity);
    setToCode(fromCode);
    setToCity(fromCity);
  };

  const handleSearch = () => {
    if (!fromCode || !toCode || !departure) return;
    const params = new URLSearchParams({
      from: fromCode,
      fromCity,
      to: toCode,
      toCity,
      departure,
      return: returnDate,
      adults: String(passengers.adults),
      children: String(passengers.children),
      infants: String(passengers.infants),
      cabin,
      tripType,
    });
    router.push(`/results?${params.toString()}`);
  };

  const tripTypes: { key: TripType; label: string }[] = [
    { key: "one-way", label: "One Way" },
    { key: "round-trip", label: "Round Trip" },
    { key: "multi-city", label: "Multi City" },
  ];

  return (
    <div className="w-full">
      {/* Trip type tabs */}
      <div className="flex gap-1 mb-6">
        {tripTypes.map((t) => (
          <button
            key={t.key}
            onClick={() => setTripType(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              tripType === t.key
                ? "gold-gradient text-[#0D1B2A] shadow-lg shadow-[#C9A84C]/20"
                : "text-gray-400 hover:text-white border border-white/10 hover:border-white/20"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search form */}
      <div className="glass rounded-2xl p-4 space-y-4">
        {/* Airport row */}
        <div className="flex items-end gap-2">
          <AirportDropdown
            value={fromCode}
            onChange={(code, city) => { setFromCode(code); setFromCity(city); }}
            placeholder="From where?"
            label="From"
            exclude={toCode}
          />

          <button
            onClick={swapAirports}
            className="mb-1 w-9 h-9 rounded-full border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-all shrink-0 hover:rotate-180 duration-300"
          >
            <ArrowLeftRight size={14} />
          </button>

          <AirportDropdown
            value={toCode}
            onChange={(code, city) => { setToCode(code); setToCity(city); }}
            placeholder="Where to?"
            label="To"
            exclude={fromCode}
          />
        </div>

        {/* Dates + passengers row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Departure */}
          <div>
            <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">
              Departure
            </label>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors">
              <Calendar size={14} className="text-[#C9A84C] shrink-0" />
              <input
                type="date"
                value={departure}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDeparture(e.target.value)}
                className="flex-1 bg-transparent text-white text-sm outline-none min-w-0"
              />
            </div>
          </div>

          {/* Return */}
          <div className={tripType === "one-way" ? "opacity-40 pointer-events-none" : ""}>
            <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">
              Return
            </label>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors">
              <Calendar size={14} className="text-[#C9A84C] shrink-0" />
              <input
                type="date"
                value={returnDate}
                min={departure || new Date().toISOString().split("T")[0]}
                onChange={(e) => setReturnDate(e.target.value)}
                className="flex-1 bg-transparent text-white text-sm outline-none min-w-0"
                disabled={tripType === "one-way"}
              />
            </div>
          </div>

          {/* Passengers */}
          <PassengerDropdown passengers={passengers} onChange={setPassengers} />

          {/* Cabin */}
          <div ref={cabinRef} className="relative">
            <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">
              Cabin Class
            </label>
            <button
              onClick={() => setCabinOpen(!cabinOpen)}
              className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full"
            >
              <Plane size={14} className="text-[#C9A84C] shrink-0" />
              <span className="flex-1 text-left text-white text-sm font-medium truncate">{cabin}</span>
              <ChevronDown size={13} className={`text-gray-400 transition-transform ${cabinOpen ? "rotate-180" : ""}`} />
            </button>
            {cabinOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">
                {CABIN_CLASSES.map((c) => (
                  <button
                    key={c}
                    onClick={() => { setCabin(c); setCabinOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      cabin === c
                        ? "text-[#C9A84C] bg-[#C9A84C]/10"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          disabled={!fromCode || !toCode || !departure}
          className="w-full gold-gradient text-[#0D1B2A] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#C9A84C]/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed text-base"
        >
          <Search size={18} />
          Search Flights
        </button>
      </div>
    </div>
  );
}
