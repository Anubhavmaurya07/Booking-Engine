import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import { Shield, Clock, Award, Globe, HeadphonesIcon } from "lucide-react";

const FEATURES = [
  { icon: Shield, title: "Secure Booking", desc: "PCI-DSS compliant payments with full data encryption" },
  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance from our travel experts" },
  { icon: Award, title: "Best Price Guarantee", desc: "We match any lower fare you find within 24 hours" },
  { icon: Globe, title: "Global Network", desc: "Access to 500+ airlines and 10,000+ routes worldwide" },
];

const POPULAR_PACKAGES = [
  { emoji: "🏝️", dest: "Maldives", tag: "5 Nights · All Inclusive", price: "KES 185,000", badge: "Bestseller" },
  { emoji: "🦁", dest: "Masai Mara Safari", tag: "4 Nights · Game Drives", price: "KES 95,000", badge: "Local Favourite" },
  { emoji: "🌆", dest: "Dubai Explorer", tag: "6 Nights · City & Desert", price: "KES 145,000", badge: "Popular" },
  { emoji: "🏖️", dest: "Zanzibar Escape", tag: "5 Nights · Beach Resort", price: "KES 78,000", badge: "New" },
  { emoji: "🗼", dest: "Europe Grand Tour", tag: "10 Nights · Multi-city", price: "KES 320,000", badge: "Premium" },
  { emoji: "🐠", dest: "Seychelles Retreat", tag: "7 Nights · Luxury Beach", price: "KES 260,000", badge: "Luxury" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero with service tabs — client component */}
      <HomeHero />

      {/* Popular Holiday Packages */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs font-semibold uppercase tracking-widest">Holiday Packages</span>
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D1B2A]">Handpicked Experiences</h2>
          <p className="text-gray-500 mt-2 text-sm">Curated holiday packages for every traveller</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {POPULAR_PACKAGES.map((pkg, i) => (
            <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#C9A84C]/20 transition-all duration-300 cursor-pointer">
              <div className="h-40 bg-gradient-to-br from-[#0D1B2A] to-[#1A2F45] flex items-center justify-center relative">
                <span className="text-7xl">{pkg.emoji}</span>
                <span className="absolute top-3 right-3 bg-[#C9A84C] text-[#0D1B2A] text-[10px] font-bold px-2 py-0.5 rounded-full">{pkg.badge}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-[#0D1B2A]">{pkg.dest}</h3>
                    <p className="text-gray-400 text-xs mt-0.5">{pkg.tag}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">from</div>
                    <div className="text-[#C9A84C] font-bold">{pkg.price}</div>
                    <div className="text-xs text-gray-400">per person</div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400">Includes: Flights · Hotel · Transfers</span>
                  <span className="text-[#C9A84C] text-xs font-semibold group-hover:underline">View →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why TravKings */}
      <section className="py-16 bg-[#0D1B2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs font-semibold uppercase tracking-widest">Why Choose Us</span>
              <div className="h-px w-8 bg-[#C9A84C]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">The TravKings Advantage</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:border-[#C9A84C]/40 transition-all group">
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon size={20} className="text-[#0D1B2A]" />
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-[#0D1B2A] rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #C9A84C 0%, transparent 70%)" }} />
            <HeadphonesIcon size={40} className="text-[#C9A84C] mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Need Help Planning?</h2>
            <p className="text-gray-400 mb-6 text-sm">
              Our travel experts are available 24/7 — flights, hotels, visas, cabs, or full holiday packages.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+254700000000" className="gold-gradient text-[#0D1B2A] font-bold px-6 py-3 rounded-full hover:shadow-lg hover:shadow-[#C9A84C]/30 transition-all">Call Us Now</a>
              <a href="https://travkings.com/contact" className="border border-[#C9A84C]/40 text-[#C9A84C] font-semibold px-6 py-3 rounded-full hover:bg-[#C9A84C]/10 transition-all">Send a Message</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D1B2A] border-t border-[#C9A84C]/20 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-500 text-sm">© {new Date().getFullYear()} TravKings Tours &amp; Travels. All rights reserved.</div>
          <div className="text-gray-600 text-xs">A <span className="text-[#C9A84C]">Kings Group Africa</span> Company</div>
        </div>
      </footer>
    </main>
  );
}
