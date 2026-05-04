"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Users, DollarSign, Palmtree, Search, ChevronDown, Minus, Plus } from "lucide-react";

const DESTINATIONS = [
  { name: "Maldives", emoji: "🏝️", tag: "Beach" },
  { name: "Dubai & Abu Dhabi", emoji: "🌆", tag: "City" },
  { name: "Bali, Indonesia", emoji: "🌴", tag: "Beach" },
  { name: "Paris & Europe", emoji: "🗼", tag: "Culture" },
  { name: "Safari – Masai Mara", emoji: "🦁", tag: "Safari" },
  { name: "Zanzibar", emoji: "🏖️", tag: "Beach" },
  { name: "Turkish Delight", emoji: "🕌", tag: "Culture" },
  { name: "Singapore & Malaysia", emoji: "🌃", tag: "City" },
  { name: "Cape Town & Safari", emoji: "🌍", tag: "Safari" },
  { name: "Seychelles", emoji: "🐠", tag: "Beach" },
  { name: "Thailand Explorer", emoji: "🐘", tag: "Adventure" },
  { name: "Egypt & Pyramids", emoji: "🐫", tag: "History" },
];

const DEPARTURE_CITIES = ["Nairobi", "Mombasa", "Kampala", "Dar es Salaam", "Addis Ababa", "Lagos", "Accra", "Johannesburg"];
const BUDGETS = ["Any Budget", "Under KES 100K", "KES 100K–200K", "KES 200K–400K", "KES 400K–700K", "KES 700K+"];
const DURATIONS = ["Any Duration", "3–4 Days", "5–7 Days", "8–10 Days", "11–14 Days", "15+ Days"];
const THEMES = ["All", "Beach", "Safari", "City", "Culture", "Adventure", "Honeymoon", "Family", "History"];

export default function HolidaySearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [destOpen, setDestOpen] = useState(false);
  const [departureCity, setDepartureCity] = useState("Nairobi");
  const [depOpen, setDepOpen] = useState(false);
  const [travelMonth, setTravelMonth] = useState("");
  const [budget, setBudget] = useState("Any Budget");
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [duration, setDuration] = useState("Any Duration");
  const [durOpen, setDurOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [theme, setTheme] = useState("All");
  const [guestOpen, setGuestOpen] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);
  const depRef = useRef<HTMLDivElement>(null);
  const budgetRef = useRef<HTMLDivElement>(null);
  const durRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const now = new Date();
    const m = now.toISOString().slice(0, 7);
    setTravelMonth(m);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) setDestOpen(false);
      if (depRef.current && !depRef.current.contains(e.target as Node)) setDepOpen(false);
      if (budgetRef.current && !budgetRef.current.contains(e.target as Node)) setBudgetOpen(false);
      if (durRef.current && !durRef.current.contains(e.target as Node)) setDurOpen(false);
      if (guestRef.current && !guestRef.current.contains(e.target as Node)) setGuestOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filteredDest = DESTINATIONS.filter((d) => theme === "All" || d.tag === theme);

  const handleSearch = () => {
    const p = new URLSearchParams({ destination: destination || "Any", from: departureCity, month: travelMonth, budget, duration, adults: String(adults), children: String(children), theme });
    router.push(`/holidays?${p}`);
  };

  const DropdownBtn = ({ label, value, open, setOpen, refEl, children: ch }: {
    label: string; value: string; open: boolean; setOpen: (o: boolean) => void;
    refEl: React.RefObject<HTMLDivElement | null>; children: React.ReactNode;
  }) => (
    <div ref={refEl} className="relative">
      <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">{label}</label>
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full">
        <span className="flex-1 text-left text-white text-sm truncate">{value}</span>
        <ChevronDown size={13} className={`text-gray-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="absolute top-full left-0 mt-2 min-w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">{ch}</div>}
    </div>
  );

  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      {/* Theme quick filters */}
      <div className="flex flex-wrap gap-1.5">
        {THEMES.map((t) => (
          <button key={t} onClick={() => setTheme(t)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${theme === t ? "gold-gradient text-[#0D1B2A]" : "border border-white/20 text-gray-400 hover:text-white hover:border-white/30"}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Destination + Departure */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Destination */}
        <div ref={destRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Destination / Package</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 cursor-text" onClick={() => setDestOpen(true)}>
            <Palmtree size={15} className="text-[#C9A84C] shrink-0" />
            <span className={`flex-1 text-sm ${destination ? "text-white" : "text-gray-500"}`}>{destination || "Where do you want to go?"}</span>
          </div>
          {destOpen && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto">
              <button className="w-full text-left px-4 py-2.5 text-gray-400 text-sm hover:bg-white/5 border-b border-white/10"
                onClick={() => { setDestination(""); setDestOpen(false); }}>
                🌍 Anywhere (Surprise me!)
              </button>
              {filteredDest.map((d) => (
                <button key={d.name} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#C9A84C]/10 text-left"
                  onClick={() => { setDestination(d.name); setDestOpen(false); }}>
                  <span className="text-xl">{d.emoji}</span>
                  <div>
                    <div className="text-white text-sm font-medium">{d.name}</div>
                    <div className="text-[#C9A84C]/70 text-xs">{d.tag}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Departure city */}
        <DropdownBtn label="Departure City" value={departureCity} open={depOpen} setOpen={setDepOpen} refEl={depRef}>
          {DEPARTURE_CITIES.map((c) => (
            <button key={c} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${departureCity === c ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}
              onClick={() => { setDepartureCity(c); setDepOpen(false); }}>
              <MapPin size={11} className="inline mr-1.5 text-[#C9A84C]" />{c}
            </button>
          ))}
        </DropdownBtn>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Travel month */}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Travel Month</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50">
            <Calendar size={14} className="text-[#C9A84C] shrink-0" />
            <input type="month" value={travelMonth} onChange={(e) => setTravelMonth(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
        </div>

        {/* Budget */}
        <DropdownBtn label="Budget (per person)" value={budget} open={budgetOpen} setOpen={setBudgetOpen} refEl={budgetRef}>
          {BUDGETS.map((b) => (
            <button key={b} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${budget === b ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}
              onClick={() => { setBudget(b); setBudgetOpen(false); }}>
              <DollarSign size={11} className="inline mr-1 text-[#C9A84C]" />{b}
            </button>
          ))}
        </DropdownBtn>

        {/* Duration */}
        <DropdownBtn label="Duration" value={duration} open={durOpen} setOpen={setDurOpen} refEl={durRef}>
          {DURATIONS.map((d) => (
            <button key={d} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${duration === d ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}
              onClick={() => { setDuration(d); setDurOpen(false); }}>{d}
            </button>
          ))}
        </DropdownBtn>

        {/* Guests */}
        <div ref={guestRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Travellers</label>
          <button onClick={() => setGuestOpen(!guestOpen)}
            className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 w-full">
            <Users size={14} className="text-[#C9A84C]" />
            <span className="flex-1 text-left text-white text-sm">{adults + children} Traveller{adults + children > 1 ? "s" : ""}</span>
            <ChevronDown size={13} className={`text-gray-400 transition-transform ${guestOpen ? "rotate-180" : ""}`} />
          </button>
          {guestOpen && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 p-4 space-y-4">
              {[{ label: "Adults", val: adults, set: setAdults, min: 1 }, { label: "Children", val: children, set: setChildren, min: 0 }].map(({ label, val, set, min }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-white text-sm">{label}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => set(Math.max(min, val - 1))}
                      className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors flex items-center justify-center">
                      <Minus size={12} />
                    </button>
                    <span className="text-white w-4 text-center text-sm font-semibold">{val}</span>
                    <button onClick={() => set(val + 1)}
                      className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors flex items-center justify-center">
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
              <button onClick={() => setGuestOpen(false)} className="w-full gold-gradient text-[#0D1B2A] font-semibold py-2 rounded-lg text-sm">Done</button>
            </div>
          )}
        </div>
      </div>

      <button onClick={handleSearch}
        className="w-full gold-gradient text-[#0D1B2A] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#C9A84C]/30 transition-all text-base">
        <Search size={18} /> Explore Holiday Packages
      </button>
    </div>
  );
}
