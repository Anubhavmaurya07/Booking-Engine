"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Globe, FileText, Calendar, ChevronDown, Search, Users } from "lucide-react";

const COUNTRIES = [
  { name: "United Arab Emirates", flag: "🇦🇪", code: "UAE" },
  { name: "United Kingdom", flag: "🇬🇧", code: "UK" },
  { name: "United States", flag: "🇺🇸", code: "USA" },
  { name: "Schengen Area", flag: "🇪🇺", code: "EU" },
  { name: "Canada", flag: "🇨🇦", code: "CAN" },
  { name: "Australia", flag: "🇦🇺", code: "AUS" },
  { name: "Singapore", flag: "🇸🇬", code: "SGP" },
  { name: "Turkey", flag: "🇹🇷", code: "TUR" },
  { name: "India", flag: "🇮🇳", code: "IND" },
  { name: "China", flag: "🇨🇳", code: "CHN" },
  { name: "Japan", flag: "🇯🇵", code: "JPN" },
  { name: "Saudi Arabia", flag: "🇸🇦", code: "SAU" },
  { name: "Qatar", flag: "🇶🇦", code: "QAT" },
  { name: "South Africa", flag: "🇿🇦", code: "ZAF" },
  { name: "Thailand", flag: "🇹🇭", code: "THA" },
];

const NATIONALITIES = [
  "Kenyan", "Ugandan", "Tanzanian", "Ethiopian", "Nigerian", "Ghanaian",
  "South African", "Egyptian", "Rwandan", "Zambian", "Zimbabwean", "Mozambican",
];

const VISA_TYPES = ["Tourist", "Business", "Student", "Transit", "Work", "Family / Dependent"];

export default function VisaSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState<typeof COUNTRIES[0] | null>(COUNTRIES[0]);
  const [destOpen, setDestOpen] = useState(false);
  const [destQuery, setDestQuery] = useState(COUNTRIES[0].name);
  const [nationality, setNationality] = useState("Kenyan");
  const [natOpen, setNatOpen] = useState(false);
  const [visaType, setVisaType] = useState("Tourist");
  const [typeOpen, setTypeOpen] = useState(false);
  const [travelDate, setTravelDate] = useState("");
  const [applicants, setApplicants] = useState(1);
  const destRef = useRef<HTMLDivElement>(null);
  const natRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = new Date(); d.setDate(d.getDate() + 30);
    setTravelDate(d.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) setDestOpen(false);
      if (natRef.current && !natRef.current.contains(e.target as Node)) setNatOpen(false);
      if (typeRef.current && !typeRef.current.contains(e.target as Node)) setTypeOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filteredCountries = COUNTRIES.filter((c) => c.name.toLowerCase().includes(destQuery.toLowerCase()));

  const handleSearch = () => {
    if (!destination) return;
    const p = new URLSearchParams({ country: destination.name, code: destination.code, nationality, visaType, travelDate, applicants: String(applicants) });
    router.push(`/visa?${p}`);
  };

  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Destination country */}
        <div ref={destRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Destination Country</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors cursor-text" onClick={() => setDestOpen(true)}>
            <Globe size={15} className="text-[#C9A84C] shrink-0" />
            {destination && !destOpen && (
              <div className="flex items-center gap-2 flex-1">
                <span className="text-lg">{destination.flag}</span>
                <span className="text-white text-sm font-medium">{destination.name}</span>
              </div>
            )}
            {destOpen && (
              <input autoFocus className="flex-1 bg-transparent text-white text-sm outline-none"
                value={destQuery} onChange={(e) => setDestQuery(e.target.value)}
                placeholder="Search country..." />
            )}
            <ChevronDown size={13} className={`text-gray-400 transition-transform ${destOpen ? "rotate-180" : ""}`} />
          </div>
          {destOpen && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 max-h-56 overflow-y-auto">
              {filteredCountries.map((c) => (
                <button key={c.code} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#C9A84C]/10 text-left"
                  onClick={() => { setDestination(c); setDestQuery(c.name); setDestOpen(false); }}>
                  <span className="text-lg">{c.flag}</span>
                  <span className="text-white text-sm">{c.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Nationality */}
        <div ref={natRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Your Nationality</label>
          <button onClick={() => setNatOpen(!natOpen)}
            className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full">
            <FileText size={15} className="text-[#C9A84C] shrink-0" />
            <span className="flex-1 text-left text-white text-sm">{nationality}</span>
            <ChevronDown size={13} className={`text-gray-400 transition-transform ${natOpen ? "rotate-180" : ""}`} />
          </button>
          {natOpen && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 max-h-52 overflow-y-auto">
              {NATIONALITIES.map((n) => (
                <button key={n} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${nationality === n ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}
                  onClick={() => { setNationality(n); setNatOpen(false); }}>{n}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Visa Type */}
        <div ref={typeRef} className="relative">
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Visa Type</label>
          <button onClick={() => setTypeOpen(!typeOpen)}
            className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50 transition-colors w-full">
            <FileText size={14} className="text-[#C9A84C]" />
            <span className="flex-1 text-left text-white text-sm">{visaType}</span>
            <ChevronDown size={13} className={`text-gray-400 transition-transform ${typeOpen ? "rotate-180" : ""}`} />
          </button>
          {typeOpen && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#1A2F45] border border-[#C9A84C]/20 rounded-xl shadow-2xl z-50 overflow-hidden">
              {VISA_TYPES.map((t) => (
                <button key={t} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${visaType === t ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300 hover:bg-white/5"}`}
                  onClick={() => { setVisaType(t); setTypeOpen(false); }}>{t}</button>
              ))}
            </div>
          )}
        </div>

        {/* Travel date */}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">Intended Travel Date</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 hover:border-[#C9A84C]/50">
            <Calendar size={14} className="text-[#C9A84C] shrink-0" />
            <input type="date" value={travelDate} min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setTravelDate(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none min-w-0" />
          </div>
        </div>

        {/* Applicants */}
        <div>
          <label className="block text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1.5">No. of Applicants</label>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5">
            <Users size={14} className="text-[#C9A84C]" />
            <select value={applicants} onChange={(e) => setApplicants(Number(e.target.value))}
              className="flex-1 bg-transparent text-white text-sm outline-none cursor-pointer">
              {[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n} value={n} className="bg-[#1A2F45]">{n} applicant{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Info strip */}
      <div className="flex flex-wrap gap-3">
        {["Tourist", "Business", "Student"].map((t) => (
          <button key={t} onClick={() => setVisaType(t)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-all ${visaType === t ? "border-[#C9A84C] text-[#C9A84C] bg-[#C9A84C]/10" : "border-white/15 text-gray-400 hover:border-white/30"}`}>
            ✓ {t} Visa
          </button>
        ))}
        <span className="text-gray-500 text-xs flex items-center ml-auto">Processed in 2–5 working days</span>
      </div>

      <button onClick={handleSearch}
        className="w-full gold-gradient text-[#0D1B2A] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#C9A84C]/30 transition-all text-base">
        <Search size={18} /> Check Visa Requirements
      </button>
    </div>
  );
}
