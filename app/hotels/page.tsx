"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HotelSearch from "@/components/HotelSearch";
import { Star, MapPin, Wifi, Coffee, Car, Waves, Dumbbell, UtensilsCrossed, ArrowLeft, Heart, Check } from "lucide-react";

interface Hotel {
  id: string;
  name: string;
  area: string;
  stars: number;
  rating: number;
  reviews: number;
  pricePerNight: number;
  type: string;
  amenities: string[];
  image: string;
  tag?: string;
  freeCancel: boolean;
  breakfastIncl: boolean;
}

const AMENITY_ICONS: Record<string, { icon: React.ElementType; label: string }> = {
  wifi:       { icon: Wifi,            label: "Free Wi-Fi" },
  pool:       { icon: Waves,           label: "Pool" },
  parking:    { icon: Car,             label: "Parking" },
  gym:        { icon: Dumbbell,        label: "Gym" },
  restaurant: { icon: UtensilsCrossed, label: "Restaurant" },
  breakfast:  { icon: Coffee,          label: "Breakfast" },
};

function generateHotels(destination: string, nights: number): Hotel[] {
  const hotels = [
    { name: `${destination} Grand Palace Hotel`, area: "City Centre", stars: 5, type: "Hotel", tag: "Top Rated", amenities: ["wifi", "pool", "gym", "restaurant", "parking"], freeCancel: true, breakfastIncl: true, base: 18000 },
    { name: `Royal ${destination} Resort & Spa`, area: "Beach Front", stars: 5, type: "Resort", tag: "Bestseller", amenities: ["wifi", "pool", "gym", "restaurant", "breakfast"], freeCancel: true, breakfastIncl: true, base: 24000 },
    { name: `${destination} Boutique Suites`, area: "Old Town", stars: 4, type: "Hotel", amenities: ["wifi", "breakfast", "parking"], freeCancel: true, breakfastIncl: false, base: 9500 },
    { name: `Vista ${destination} Apartments`, area: "Marina District", stars: 4, type: "Apartment", tag: "Great Value", amenities: ["wifi", "gym", "parking"], freeCancel: false, breakfastIncl: false, base: 7200 },
    { name: `${destination} Heritage Inn`, area: "Cultural Quarter", stars: 3, type: "Hotel", amenities: ["wifi", "breakfast"], freeCancel: true, breakfastIncl: true, base: 5500 },
    { name: `Kings Collection ${destination}`, area: "Business District", stars: 5, type: "Hotel", tag: "Premium", amenities: ["wifi", "pool", "gym", "restaurant", "breakfast", "parking"], freeCancel: true, breakfastIncl: true, base: 32000 },
  ];

  return hotels.map((h, i) => ({
    id: `HTL${i}${Date.now()}`,
    name: h.name,
    area: h.area,
    stars: h.stars,
    rating: 3.8 + Math.random() * 1.1,
    reviews: 120 + Math.floor(Math.random() * 880),
    pricePerNight: h.base + Math.floor(Math.random() * 3000),
    type: h.type,
    amenities: h.amenities,
    image: ["🏨", "🏩", "🏪", "🏰", "🌴", "🏯"][i % 6],
    tag: h.tag,
    freeCancel: h.freeCancel,
    breakfastIncl: h.breakfastIncl,
  }));
}

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={11} className={i < count ? "text-[#C9A84C] fill-[#C9A84C]" : "text-gray-300"} />
      ))}
    </div>
  );
}

function HotelCard({ hotel, nights, onBook }: { hotel: Hotel; nights: number; onBook: () => void }) {
  const [saved, setSaved] = useState(false);
  const total = hotel.pricePerNight * nights;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#C9A84C]/20 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        {/* Image placeholder */}
        <div className="sm:w-52 h-40 sm:h-auto bg-gradient-to-br from-[#0D1B2A] to-[#1A2F45] flex items-center justify-center shrink-0 relative">
          <span className="text-6xl">{hotel.image}</span>
          {hotel.tag && (
            <span className="absolute top-2 left-2 bg-[#C9A84C] text-[#0D1B2A] text-[10px] font-bold px-2 py-0.5 rounded-full">{hotel.tag}</span>
          )}
          <button onClick={() => setSaved(!saved)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
            <Heart size={13} className={saved ? "fill-red-400 text-red-400" : "text-white"} />
          </button>
        </div>

        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <StarRow count={hotel.stars} />
                <span className="text-gray-400 text-xs">{hotel.type}</span>
              </div>
              <h3 className="font-bold text-[#0D1B2A] text-base leading-tight">{hotel.name}</h3>
              <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                <MapPin size={11} /> {hotel.area}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 justify-end mb-1">
                <span className="bg-[#0D1B2A] text-white text-xs font-bold px-2 py-0.5 rounded">{hotel.rating.toFixed(1)}</span>
                <span className="text-gray-400 text-xs">{hotel.reviews} reviews</span>
              </div>
              <div className="text-[#C9A84C] font-bold text-xl">KES {hotel.pricePerNight.toLocaleString()}</div>
              <div className="text-gray-400 text-xs">per night</div>
              {nights > 0 && <div className="text-[#0D1B2A] font-semibold text-sm mt-1">KES {total.toLocaleString()} total</div>}
            </div>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-2">
            {hotel.amenities.slice(0, 5).map((a) => {
              const { icon: Icon, label } = AMENITY_ICONS[a] ?? { icon: Check, label: a };
              return (
                <span key={a} className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
                  <Icon size={10} /> {label}
                </span>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
            <div className="flex gap-3 text-xs">
              {hotel.freeCancel && <span className="text-emerald-500 flex items-center gap-0.5"><Check size={11} /> Free cancellation</span>}
              {hotel.breakfastIncl && <span className="text-blue-500 flex items-center gap-0.5"><Coffee size={11} /> Breakfast included</span>}
            </div>
            <button onClick={onBook} className="gold-gradient text-[#0D1B2A] font-bold px-5 py-2 rounded-xl text-sm hover:shadow-lg hover:shadow-[#C9A84C]/20 transition-all">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HotelsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("Top Rated");
  const [filterStars, setFilterStars] = useState(0);

  const destination = searchParams.get("destination") ?? "Dubai";
  const checkIn = searchParams.get("checkIn") ?? "";
  const checkOut = searchParams.get("checkOut") ?? "";
  const roomsCount = Number(searchParams.get("rooms") ?? 1);
  const adultsCount = Number(searchParams.get("adults") ?? 2);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
    : 3;

  const formatDate = (d: string) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }); } catch { return d; } };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => { setHotels(generateHotels(destination, nights)); setLoading(false); }, 1200);
  }, [destination, nights]);

  const sorted = [...hotels]
    .filter((h) => filterStars === 0 || h.stars === filterStars)
    .sort((a, b) => {
      if (sortBy === "Price: Low") return a.pricePerNight - b.pricePerNight;
      if (sortBy === "Price: High") return b.pricePerNight - a.pricePerNight;
      if (sortBy === "Stars") return b.stars - a.stars;
      return b.rating - a.rating;
    });

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />
      <div className="bg-[#0D1B2A] pt-16 pb-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-sm flex-wrap">
            <button onClick={() => router.back()} className="flex items-center gap-1 text-gray-400 hover:text-white"><ArrowLeft size={14} /> Back</button>
            <span className="text-white font-semibold">{destination}</span>
            {checkIn && <><span className="text-gray-500">·</span><span className="text-gray-400">{formatDate(checkIn)} → {formatDate(checkOut)}</span></>}
            <span className="text-gray-500">·</span><span className="text-gray-400">{roomsCount} room{roomsCount > 1 ? "s" : ""} · {adultsCount} guest{adultsCount > 1 ? "s" : ""}</span>
          </div>
          <HotelSearch />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div className="text-sm text-gray-600">
            {loading ? <span className="animate-pulse">Searching hotels...</span> : <span><span className="font-bold text-[#0D1B2A]">{sorted.length}</span> hotels in {destination}</span>}
          </div>
          <div className="flex gap-2 flex-wrap">
            {[0,5,4,3].map((s) => (
              <button key={s} onClick={() => setFilterStars(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filterStars === s ? "gold-gradient text-[#0D1B2A]" : "bg-white border border-gray-200 text-gray-600 hover:border-[#C9A84C]/30"}`}>
                {s === 0 ? "All Stars" : `${s}★`}
              </button>
            ))}
            {["Top Rated", "Price: Low", "Price: High", "Stars"].map((opt) => (
              <button key={opt} onClick={() => setSortBy(opt)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sortBy === opt ? "bg-[#0D1B2A] text-white" : "bg-white border border-gray-200 text-gray-600"}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 animate-pulse h-40" />
            ))
          ) : (
            sorted.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} nights={nights} onBook={() => router.push(`/?service=hotels`)} />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default function HotelsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="text-gray-400">Loading hotels...</span></div>}>
      <HotelsContent />
    </Suspense>
  );
}
