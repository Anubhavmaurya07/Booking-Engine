"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Users, ChevronDown, Search, X, Minus, Plus } from "lucide-react";

const DESTINATIONS = [
  { city: "Dubai", country: "UAE", code: "DXB" },
  { city: "Nairobi", country: "Kenya", code: "NBO" },
  { city: "Mombasa", country: "Kenya", code: "MBA" },
  { city: "London", country: "UK", code: "LHR" },
  { city: "Paris", country: "France", code: "CDG" },
  { city: "New York", country: "USA", code: "JFK" },
  { city: "Singapore", country: "Singapore", code: "SIN" },
  { city: "Bangkok", country: "Thailand", code: "BKK" },
  { city: "Istanbul", country: "Turkey", code: "IST" },
  { city: "Cape Town", country: "South Africa", code: "CPT" },
  { city: "Zanzibar", country: "Tanzania", code: "ZNZ" },
  { city: "Seychelles", country: "Seychelles", code: "SEZ" },
  { city: "Mauritius", country: "Mauritius", code: "MRU" },
  { city: "Dar es Salaam", country: "Tanzania", code: "DAR" },
  { city: "Addis Ababa", country: "Ethiopia", code: "ADD" },
];

const HOTEL_TYPES = ["Any", "Hotel", "Resort", "Apartment", "Villa", "Hostel"];

interface Room { adults: number; children: number; }

export default function HotelSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("Dubai");
  const [destinationCode, setDestinationCode] = useState("DXB");
  const [destQuery, setDestQuery] = useState("Dubai");
  const [destOpen, setDestOpen] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rooms, setRooms] = useState<Room[]>([{ adults: 2, children: 0 }]);
  const [hotelType, setHotelType] = useState("Any");
  const [guestOpen, setGuestOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    const ci = new Date(today); ci.setDate(today.getDate() + 7);
    const co = new Date(today); co.setDate(today.getDate() + 10);
    setCheckIn(ci.toISOString().split("T")[0]);
    setCheckOut(co.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) setDestOpen(false);
      if (guestRef.current && !guestRef.current.contains(e.target as Node)) setGuestOpen(false);
      if (typeRef.current && !typeRef.current.contains(e.target as Node)) setTypeOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filtered = DESTINATIONS.filter(
    (d) => d.city.toLowerCase().includes(destQuery.toLowerCase()) || d.country.toLowerCase().includes(destQuery.toLowerCase())
  );

  const totalGuests = rooms.reduce((s, r) => s + r.adults + r.children, 0);
  const nights = checkIn && checkOut
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
    : 0;

  const adjustRoom = (i: number, key: keyof Room, delta: number) => {
    setRooms((prev) => prev.map((r, idx) =>
      idx === i ? { ...r, [key]: Math.max(key === "adults" ? 1 : 0, r[key] + delta) } : r
    ));
  };

  const handleSearch = () => {
    const p = new URLSearchParams({ destination, code: destinationCode, checkIn, checkOut, rooms: String(rooms.length), adults: String(rooms.reduce((s, r) => s + r.adults, 0)), children: String(rooms.reduce((s, r) => s + r.children, 0)), type: hotelType });
    router.push(`/hotels?${p}`);
  };

  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Destination */}
        <div ref={destRef} className="relative md:col-span-2">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Destination / Hotel Name</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors cursor-text" onClick={() => setDestOpen(true)}>
            <MapPin size={15} className="text-[#C9A84C] shrink-0" />
            <input
              className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-gray-500"
              placeholder="Where are you going?"
              value={destQuery}
              onChange={(e) => { setDestQuery(e.target.value); setDestOpen(true); }}
              onFocus={() => { setDestQuery(""); setDestOpen(true); }}
            />
            {destination && <button onClick={() => { setDestination(""); setDestQuery(""); }}><X size={13} className="text-gray-500" /></button>}
          </div>
          {destOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="max-h-60 overflow-y-auto">
                {filtered.map((d) => (
                  <button key={d.code} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#C9A84C]/10 text-left"
                    onClick={() => { setDestination(d.city); setDestinationCode(d.code); setDestQuery(d.city); setDestOpen(false); }}>
                    <div className="w-8 h-8 rounded-lg bg-[#0D1B2A] flex items-center justify-center shrink-0">
                      <MapPin size={12} className="text-[#C9A84C]" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{d.city}</div>
                      <div className="text-gray-400 text-xs">{d.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Check-in */}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Check-in</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors">
            <Calendar size={14} className="text-[#C9A84C] shrink-0" />
            <input type="date" value={checkIn} min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
          {nights > 0 && <p className="text-[#C9A84C]/70 text-xs mt-1">{nights} night{nights > 1 ? "s" : ""}</p>}
        </div>

        {/* Check-out */}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Check-out</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors">
            <Calendar size={14} className="text-[#C9A84C] shrink-0" />
            <input type="date" value={checkOut} min={checkIn || new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Rooms & Guests */}
        <div ref={guestRef} className="relative md:col-span-2">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Rooms &amp; Guests</label>
          <button onClick={() => setGuestOpen(!guestOpen)}
            className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full">
            <Users size={15} className="text-[#C9A84C] shrink-0" />
            <div className="flex-1 text-left">
              <div className="text-white text-sm font-semibold">{rooms.length} Room{rooms.length > 1 ? "s" : ""} · {totalGuests} Guest{totalGuests > 1 ? "s" : ""}</div>
              <div className="text-gray-400 text-xs">{rooms.map((r, i) => `R${i + 1}: ${r.adults}A${r.children > 0 ? ` ${r.children}C` : ""}`).join(" | ")}</div>
            </div>
            <ChevronDown size={14} className={`text-gray-400 transition-transform ${guestOpen ? "rotate-180" : ""}`} />
          </button>
          {guestOpen && (
            <div className="absolute top-full left-0 mt-2 w-80 bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 p-4 space-y-4">
              {rooms.map((room, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[#C9A84C] text-sm font-semibold">Room {i + 1}</span>
                    {i > 0 && (
                      <button onClick={() => setRooms((r) => r.filter((_, idx) => idx !== i))}
                        className="text-red-400 text-xs hover:text-red-300">Remove</button>
                    )}
                  </div>
                  {(["adults", "children"] as const).map((key) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <div className="text-white text-sm capitalize">{key}</div>
                        <div className="text-gray-400 text-xs">{key === "adults" ? "12+ years" : "2–11 years"}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => adjustRoom(i, key, -1)}
                          className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors flex items-center justify-center">
                          <Minus size={12} />
                        </button>
                        <span className="text-white w-4 text-center text-sm font-semibold">{room[key]}</span>
                        <button onClick={() => adjustRoom(i, key, 1)}
                          className="w-7 h-7 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1B2A] transition-colors flex items-center justify-center">
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {i < rooms.length - 1 && <div className="border-t border-white/10" />}
                </div>
              ))}
              {rooms.length < 4 && (
                <button onClick={() => setRooms((r) => [...r, { adults: 2, children: 0 }])}
                  className="w-full text-[#C9A84C] border border-[#C9A84C]/30 rounded-lg py-2 text-sm hover:bg-[#C9A84C]/10 transition-colors">
                  + Add Room
                </button>
              )}
              <button onClick={() => setGuestOpen(false)} className="w-full gold-gradient text-[#0D1B2A] font-semibold py-2 rounded-lg text-sm">Done</button>
            </div>
          )}
        </div>

        {/* Hotel Type */}
        <div ref={typeRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Property Type</label>
          <button onClick={() => setTypeOpen(!typeOpen)}
            className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full">
            <span className="flex-1 text-left text-white text-sm">{hotelType}</span>
            <ChevronDown size={13} className={`text-gray-400 transition-transform ${typeOpen ? "rotate-180" : ""}`} />
          </button>
          {typeOpen && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">
              {HOTEL_TYPES.map((t) => (
                <button key={t} onClick={() => { setHotelType(t); setTypeOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${hotelType === t ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <button onClick={handleSearch}
        className="w-full gold-gradient text-[#0D1B2A] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#C9A84C]/30 transition-all text-base">
        <Search size={18} /> Search Hotels
      </button>
    </div>
  );
}
