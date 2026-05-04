"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import VisaSearch from "@/components/VisaSearch";
import { FileText, Clock, DollarSign, Check, AlertCircle, ChevronDown, ArrowLeft, Phone, Shield } from "lucide-react";

interface VisaOption {
  id: string;
  type: string;
  duration: string;
  validity: string;
  entries: string;
  price: number;
  processingDays: string;
  features: string[];
  popular: boolean;
  documents: string[];
}

function generateVisaOptions(country: string, visaType: string, applicants: number): VisaOption[] {
  const base = [
    { type: "Standard Processing", duration: "30 days stay", validity: "3 months", entries: "Single", base: 12000, days: "5–7 working days", features: ["E-visa", "Online application", "Email confirmation"], popular: false },
    { type: "Express Processing", duration: "30 days stay", validity: "3 months", entries: "Single", base: 18000, days: "2–3 working days", features: ["E-visa", "Priority processing", "WhatsApp updates", "Dedicated agent"], popular: true },
    { type: "Multiple Entry", duration: "60 days per visit", validity: "12 months", entries: "Multiple", base: 28000, days: "5–7 working days", features: ["E-visa", "Multiple entries", "Long validity", "Online application"], popular: false },
    { type: "VIP Concierge", duration: "90 days stay", validity: "12 months", entries: "Multiple", base: 45000, days: "1–2 working days", features: ["Premium processing", "Document collection", "Airport assistance", "24/7 support", "Guaranteed approval"], popular: false },
  ];

  const docs = ["Valid passport (min 6 months validity)", "Recent passport photo (white background)", "Bank statements (3 months)", "Travel itinerary / flight booking", "Accommodation proof", "Travel insurance"];

  return base.map((v, i) => ({
    id: `VISA${i}${Date.now()}`,
    type: v.type,
    duration: v.duration,
    validity: v.validity,
    entries: v.entries,
    price: v.base * applicants,
    processingDays: v.days,
    features: v.features,
    popular: v.popular,
    documents: docs.slice(0, 4 + i),
  }));
}

function VisaCard({ option, applicants, onApply }: { option: VisaOption; applicants: number; onApply: () => void }) {
  const [docsOpen, setDocsOpen] = useState(false);

  return (
    <div className={`bg-white rounded-2xl border-2 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${option.popular ? "border-[#C9A84C]" : "border-gray-100 hover:border-[#C9A84C]/20"}`}>
      {option.popular && (
        <div className="bg-[#C9A84C] text-[#0D1B2A] text-xs font-bold text-center py-1.5 tracking-wide">
          ⭐ MOST POPULAR · RECOMMENDED
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-[#0D1B2A] text-lg">{option.type}</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                <Clock size={10} /> {option.processingDays}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                <FileText size={10} /> {option.duration}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                Validity: {option.validity}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                {option.entries} Entry
              </span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[#C9A84C] font-bold text-2xl">KES {option.price.toLocaleString()}</div>
            <div className="text-gray-400 text-xs">for {applicants} applicant{applicants > 1 ? "s" : ""}</div>
            <div className="text-gray-400 text-xs">incl. all fees</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
          {option.features.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
              <Check size={13} className="text-emerald-500 shrink-0" /> {f}
            </div>
          ))}
        </div>

        {/* Documents accordion */}
        <button onClick={() => setDocsOpen(!docsOpen)}
          className="flex items-center gap-1 text-xs text-[#C9A84C] hover:underline mb-3">
          <ChevronDown size={12} className={`transition-transform ${docsOpen ? "rotate-180" : ""}`} />
          {docsOpen ? "Hide" : "View"} required documents ({option.documents.length})
        </button>
        {docsOpen && (
          <div className="bg-gray-50 rounded-xl p-3 mb-3 space-y-1.5">
            {option.documents.map((d, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                <span className="text-[#C9A84C] font-bold shrink-0">{i + 1}.</span> {d}
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={onApply} className="flex-1 gold-gradient text-[#0D1B2A] font-bold py-3 rounded-xl text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all">
            Apply Now
          </button>
          <a href="tel:+254700000000" className="flex items-center gap-1.5 border border-[#0D1B2A]/20 text-[#0D1B2A] px-4 py-3 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">
            <Phone size={14} /> Call
          </a>
        </div>
      </div>
    </div>
  );
}

function VisaContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [options, setOptions] = useState<VisaOption[]>([]);
  const [loading, setLoading] = useState(true);

  const country = searchParams.get("country") ?? "United Arab Emirates";
  const nationality = searchParams.get("nationality") ?? "Kenyan";
  const visaType = searchParams.get("visaType") ?? "Tourist";
  const applicants = Number(searchParams.get("applicants") ?? 1);
  const travelDate = searchParams.get("travelDate") ?? "";

  const formatDate = (d: string) => { try { return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }); } catch { return d; } };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => { setOptions(generateVisaOptions(country, visaType, applicants)); setLoading(false); }, 900);
  }, [country, visaType, applicants]);

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />
      <div className="bg-[#0D1B2A] pt-16 pb-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-sm flex-wrap">
            <button onClick={() => router.back()} className="flex items-center gap-1 text-gray-400 hover:text-white"><ArrowLeft size={14} /> Back</button>
            <FileText size={14} className="text-[#C9A84C]" />
            <span className="text-white font-semibold">{visaType} Visa · {country}</span>
            <span className="text-gray-500">·</span><span className="text-gray-400">{nationality} passport · {applicants} applicant{applicants > 1 ? "s" : ""}</span>
          </div>
          <VisaSearch />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Alert */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-800 font-semibold text-sm">Requirements for {nationality} passport holders travelling to {country}</p>
            <p className="text-amber-600 text-xs mt-1">Processing times may vary. Apply at least 2 weeks before your intended travel date of {travelDate ? formatDate(travelDate) : "—"}.</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="bg-white rounded-2xl h-48 border border-gray-100 animate-pulse" />)}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {options.map((opt) => <VisaCard key={opt.id} option={opt} applicants={applicants} onApply={() => router.push("/")} />)}
          </div>
        )}

        {/* Trust section */}
        <div className="mt-8 bg-[#0D1B2A] rounded-2xl p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { icon: Shield, title: "100% Secure", desc: "Your documents are handled with full confidentiality" },
              { icon: Check, title: "Guaranteed Service", desc: "We refund fully if your visa is rejected due to our error" },
              { icon: Clock, title: "Express Options", desc: "Urgent processing available — results in 24–48 hours" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <Icon size={24} className="text-[#C9A84C] mx-auto mb-2" />
                <div className="text-white font-semibold text-sm">{title}</div>
                <div className="text-gray-400 text-xs mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function VisaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="text-gray-400">Loading visa options...</span></div>}>
      <VisaContent />
    </Suspense>
  );
}
