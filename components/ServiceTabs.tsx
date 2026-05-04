"use client";

import { Plane, Hotel, Car, FileText, Palmtree } from "lucide-react";

export type ServiceType = "flights" | "hotels" | "cabs" | "visa" | "holidays";

const SERVICES: { key: ServiceType; label: string; icon: React.ElementType }[] = [
  { key: "flights",  label: "Flights",          icon: Plane     },
  { key: "hotels",   label: "Hotels",            icon: Hotel     },
  { key: "cabs",     label: "Cabs",              icon: Car       },
  { key: "visa",     label: "Visa Services",     icon: FileText  },
  { key: "holidays", label: "Holiday Packages",  icon: Palmtree  },
];

export default function ServiceTabs({
  active,
  onChange,
}: {
  active: ServiceType;
  onChange: (s: ServiceType) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 mb-6">
      {SERVICES.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            active === key
              ? "gold-gradient text-[#0D1B2A] shadow-lg shadow-[#C9A84C]/25"
              : "bg-white/10 text-gray-300 border border-white/15 hover:bg-white/15 hover:text-white"
          }`}
        >
          <Icon size={14} />
          {label}
        </button>
      ))}
    </div>
  );
}
