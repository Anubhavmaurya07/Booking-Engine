"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Clock, Car, ChevronDown, Search, ArrowLeftRight } from "lucide-react";

const CITIES = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Kampala", "Dar es Salaam",
  "Arusha", "Zanzibar", "Dubai", "London", "Singapore", "Bangkok", "Addis Ababa",
];

const CAB_TYPES = [
  { id: "economy", label: "Economy", desc: "Sedan · Up to 4 passengers", icon: "🚗" },
  { id: "suv", label: "SUV", desc: "SUV · Up to 6 passengers", icon: "🚙" },
  { id: "luxury", label: "Luxury", desc: "Premium sedan · Up to 4", icon: "🏎️" },
  { id: "van", label: "Van / Minibus", desc: "Van · Up to 12 passengers", icon: "🚐" },
];

type TripMode = "one-way" | "round-trip" | "hourly";

export default function CabSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<TripMode>("one-way");
  const [pickup, setPickup] = useState("Nairobi");
  const [dropoff, setDropoff] = useState("Mombasa");
  const [pickupOpen, setPickupOpen] = useState(false);
  const [dropoffOpen, setDropoffOpen] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState("");
  const [hours, setHours] = useState(4);
  const [cabType, setCabType] = useState("economy");
  const [passengers, setPassengers] = useState(2);
  const pickupRef = useRef<HTMLDivElement>(null);
  const dropoffRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = new Date(); d.setDate(d.getDate() + 1);
    setDate(d.toISOString().split("T")[0]);
    const r = new Date(); r.setDate(r.getDate() + 3);
    setReturnDate(r.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (pickupRef.current && !pickupRef.current.contains(e.target as Node)) setPickupOpen(false);
      if (dropoffRef.current && !dropoffRef.current.contains(e.target as Node)) setDropoffOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const swap = () => { const t = pickup; setPickup(dropoff); setDropoff(t); };

  const handleSearch = () => {
    const p = new URLSearchParams({ pickup, dropoff, date, time, returnDate, hours: String(hours), cabType, passengers: String(passengers), mode });
    router.push(`/cabs?${p}`);
  };

  const CityDropdown = ({ value, setValue, open, setOpen, refEl, label }: {
    value: string; setValue: (v: string) => void; open: boolean; setOpen: (o: boolean) => void;
    refEl: React.RefObject<HTMLDivElement | null>; label: string;
  }) => {
    const [q, setQ] = useState(value);
    const filtered = CITIES.filter((c) => c.toLowerCase().includes(q.toLowerCase()));
    return (
      <div ref={refEl} className="relative flex-1">
        <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">{label}</label>
        <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors cursor-text" onClick={() => setOpen(true)}>
          <MapPin size={14} className="text-[#C9A84C] shrink-0" />
          {open ? (
            <input autoFocus className="flex-1 bg-transparent text-white text-sm outline-none"
              value={q} onChange={(e) => setQ(e.target.value)} />
          ) : (
            <span className="text-white text-sm font-medium flex-1">{value}</span>
          )}
        </div>
        {open && (
          <div className="absolute top-full left-0 mt-2 w-56 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden max-h-52 overflow-y-auto">
            {filtered.map((c) => (
              <button key={c} className="w-full text-left px-4 py-2.5 text-white text-sm hover:bg-[#C9A84C]/10"
                onClick={() => { setValue(c); setQ(c); setOpen(false); }}>{c}</button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      {/* Mode tabs */}
      <div className="flex gap-1">
        {(["one-way", "round-trip", "hourly"] as TripMode[]).map((m) => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-all ${mode === m ? "gold-gradient text-[#0D1B2A]" : "text-gray-400 border border-white/15 hover:text-white"}`}>
            {m.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Pickup / Dropoff */}
      <div className="flex items-end gap-2">
        <CityDropdown value={pickup} setValue={setPickup} open={pickupOpen} setOpen={setPickupOpen} refEl={pickupRef} label="Pickup Location" />
        {mode !== "hourly" && (
          <>
            <button onClick={swap} className="mb-1 w-9 h-9 rounded-full border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-all hover:rotate-180 duration-300 shrink-0">
              <ArrowLeftRight size={14} />
            </button>
            <CityDropdown value={dropoff} setValue={setDropoff} open={dropoffOpen} setOpen={setDropoffOpen} refEl={dropoffRef} label="Drop-off Location" />
          </>
        )}
      </div>

      {/* Date / Time row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Date</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50">
            <Calendar size={14} className="text-[#C9A84C] shrink-0" />
            <input type="date" value={date} min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)} className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
        </div>
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Pickup Time</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50">
            <Clock size={14} className="text-[#C9A84C] shrink-0" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
        </div>
        {mode === "round-trip" && (
          <div>
            <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Return Date</label>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50">
              <Calendar size={14} className="text-[#C9A84C] shrink-0" />
              <input type="date" value={returnDate} min={date}
                onChange={(e) => setReturnDate(e.target.value)} className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
            </div>
          </div>
        )}
        {mode === "hourly" && (
          <div>
            <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Hours</label>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5">
              <Clock size={14} className="text-[#C9A84C]" />
              <input type="number" min={1} max={24} value={hours} onChange={(e) => setHours(Number(e.target.value))}
                className="flex-1 bg-transparent text-white text-sm outline-none w-8" />
              <span className="text-gray-400 text-xs">hrs</span>
            </div>
          </div>
        )}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Passengers</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5">
            <Car size={14} className="text-[#C9A84C]" />
            <select value={passengers} onChange={(e) => setPassengers(Number(e.target.value))}
              className="flex-1 bg-transparent text-white text-sm outline-none cursor-pointer">
              {[1,2,3,4,5,6,7,8,9,10,11,12].map((n) => <option key={n} value={n} className="bg-[#1A2F45]">{n} passenger{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Cab type */}
      <div>
        <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-2">Cab Type</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CAB_TYPES.map((c) => (
            <button key={c.id} onClick={() => setCabType(c.id)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all text-center ${cabType === c.id ? "border-[#C9A84C] bg-[#C9A84C]/10" : "border-white/15 bg-white/5 hover:border-white/30"}`}>
              <span className="text-2xl">{c.icon}</span>
              <span className={`text-xs font-semibold ${cabType === c.id ? "text-[#C9A84C]" : "text-white"}`}>{c.label}</span>
              <span className="text-gray-400 text-[10px] leading-tight">{c.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <button onClick={handleSearch}
        className="w-full gold-gradient text-[#0D1B2A] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#C9A84C]/30 transition-all text-base">
        <Search size={18} /> Search Cabs
      </button>
    </div>
  );
}
