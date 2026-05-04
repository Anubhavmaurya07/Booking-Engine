"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  Plane,
  User,
  CreditCard,
  Shield,
  ChevronRight,
  Check,
  ArrowLeft,
  Phone,
  Mail,
  AlertCircle,
  Lock,
  Star,
} from "lucide-react";

const STEPS = ["Passenger Details", "Contact Info", "Review & Pay"];

const TITLES = ["Mr", "Mrs", "Ms", "Dr", "Prof"];
const NATIONALITIES = [
  "Kenyan", "Ugandan", "Tanzanian", "Ethiopian", "Nigerian", "South African",
  "British", "American", "French", "German", "Indian", "Chinese", "Emirati",
];

interface PassengerForm {
  title: string;
  firstName: string;
  lastName: string;
  dob: string;
  passport: string;
  passportExpiry: string;
  nationality: string;
}

const emptyPassenger = (): PassengerForm => ({
  title: "Mr",
  firstName: "",
  lastName: "",
  dob: "",
  passport: "",
  passportExpiry: "",
  nationality: "Kenyan",
});

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < currentStep
                  ? "gold-gradient text-[#0D1B2A]"
                  : i === currentStep
                  ? "bg-[#0D1B2A] text-[#C9A84C] border-2 border-[#C9A84C]"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              {i < currentStep ? <Check size={14} /> : i + 1}
            </div>
            <span
              className={`text-xs font-medium hidden sm:block ${
                i === currentStep ? "text-[#0D1B2A]" : "text-gray-400"
              }`}
            >
              {step}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`w-16 sm:w-24 h-px mx-2 mb-5 transition-colors ${
                i < currentStep ? "bg-[#C9A84C]" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function PassengerField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle size={10} /> {error}
        </p>
      )}
    </div>
  );
}

const inputCls = "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-[#0D1B2A] focus:outline-none focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/20 transition-colors bg-white";
const selectCls = `${inputCls} cursor-pointer`;

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const airline = searchParams.get("airline") ?? "Kenya Airways";
  const from = searchParams.get("from") ?? "NBO";
  const fromCity = searchParams.get("fromCity") ?? "Nairobi";
  const to = searchParams.get("to") ?? "DXB";
  const toCity = searchParams.get("toCity") ?? "Dubai";
  const departure = searchParams.get("departure") ?? "";
  const returnDate = searchParams.get("return") ?? "";
  const adults = Number(searchParams.get("adults") ?? 1);
  const children = Number(searchParams.get("children") ?? 0);
  const infants = Number(searchParams.get("infants") ?? 0);
  const cabin = searchParams.get("cabin") ?? "Economy";
  const price = Number(searchParams.get("price") ?? 45000);
  const flightNumber = searchParams.get("flightNumber") ?? "KQ100";
  const dep = searchParams.get("dep") ?? "08:00";
  const arr = searchParams.get("arr") ?? "12:30";
  const duration = searchParams.get("duration") ?? "4h 30m";
  const stops = Number(searchParams.get("stops") ?? 0);

  const totalPax = adults + children + infants;
  const totalPrice = price * adults + price * 0.8 * children;
  const taxes = Math.round(totalPrice * 0.12);
  const grandTotal = totalPrice + taxes;

  const [passengers, setPassengers] = useState<PassengerForm[]>(
    Array.from({ length: adults + children }, emptyPassenger)
  );
  const [contact, setContact] = useState({ email: "", phone: "", countryCode: "+254" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updatePassenger = (i: number, field: keyof PassengerForm, value: string) => {
    setPassengers((prev) => prev.map((p, idx) => (idx === i ? { ...p, [field]: value } : p)));
  };

  const formatDate = (d: string) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    } catch { return d; }
  };

  const validateStep0 = () => {
    const errs: Record<string, string> = {};
    passengers.forEach((p, i) => {
      if (!p.firstName) errs[`${i}_firstName`] = "Required";
      if (!p.lastName) errs[`${i}_lastName`] = "Required";
      if (!p.passport) errs[`${i}_passport`] = "Required";
      if (!p.nationality) errs[`${i}_nationality`] = "Required";
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!contact.email || !/^[^@]+@[^@]+\.[^@]+$/.test(contact.email)) errs.email = "Valid email required";
    if (!contact.phone || contact.phone.length < 7) errs.phone = "Valid phone required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return;
    if (step === 1 && !validateStep1()) return;
    setStep((s) => Math.min(s + 1, 2));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    if (!agreed) { setErrors({ agree: "Please accept the terms" }); return; }
    setSubmitted(true);
  };

  if (submitted) {
    const ref = `TK${Date.now().toString().slice(-8).toUpperCase()}`;
    return (
      <main className="min-h-screen bg-[#F8F6F0]">
        <Navbar />
        <div className="pt-24 pb-16 px-4 flex items-center justify-center min-h-screen">
          <div className="max-w-lg w-full text-center">
            <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6 shadow-xl shadow-[#C9A84C]/30">
              <Check size={36} className="text-[#0D1B2A]" />
            </div>
            <h1 className="text-3xl font-bold text-[#0D1B2A] mb-2">Booking Confirmed!</h1>
            <p className="text-gray-500 mb-6">
              Your flight has been booked successfully. Confirmation sent to{" "}
              <span className="text-[#0D1B2A] font-medium">{contact.email}</span>
            </p>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6 text-left">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-gray-400 uppercase tracking-wider">Booking Reference</span>
                <span className="text-[#C9A84C] font-bold text-xl">{ref}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Route</span>
                  <span className="font-semibold text-[#0D1B2A]">{fromCity} → {toCity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Flight</span>
                  <span className="font-semibold text-[#0D1B2A]">{flightNumber} · {airline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date</span>
                  <span className="font-semibold text-[#0D1B2A]">{formatDate(departure)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Passengers</span>
                  <span className="font-semibold text-[#0D1B2A]">{totalPax}</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-2 mt-2">
                  <span className="text-gray-700 font-semibold">Total Paid</span>
                  <span className="text-[#C9A84C] font-bold text-lg">KES {grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => router.push("/")}
                className="gold-gradient text-[#0D1B2A] font-bold px-6 py-3 rounded-full"
              >
                Book Another Flight
              </button>
              <button
                onClick={() => window.print()}
                className="border border-[#0D1B2A]/20 text-[#0D1B2A] font-semibold px-6 py-3 rounded-full hover:bg-gray-50"
              >
                Print Ticket
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F6F0]">
      <Navbar />
      <div className="pt-20 max-w-6xl mx-auto px-4 py-8">
        {/* Back */}
        <button
          onClick={() => step === 0 ? router.back() : setStep(s => s - 1)}
          className="flex items-center gap-1.5 text-gray-500 hover:text-[#0D1B2A] text-sm mb-6 transition-colors"
        >
          <ArrowLeft size={15} /> {step === 0 ? "Back to results" : "Previous step"}
        </button>

        <h1 className="text-2xl font-bold text-[#0D1B2A] mb-6">Complete Your Booking</h1>

        <StepIndicator currentStep={step} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-5">
            {/* STEP 0: Passenger Details */}
            {step === 0 && (
              <div className="space-y-5">
                {passengers.map((p, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="bg-[#0D1B2A] px-5 py-3 flex items-center gap-2">
                      <User size={15} className="text-[#C9A84C]" />
                      <span className="text-white font-semibold text-sm">
                        Passenger {i + 1} · {i < adults ? `Adult` : `Child`}
                      </span>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <PassengerField label="Title">
                        <select
                          className={selectCls}
                          value={p.title}
                          onChange={(e) => updatePassenger(i, "title", e.target.value)}
                        >
                          {TITLES.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </PassengerField>

                      <PassengerField label="First Name" error={errors[`${i}_firstName`]}>
                        <input
                          className={inputCls}
                          placeholder="As on passport"
                          value={p.firstName}
                          onChange={(e) => updatePassenger(i, "firstName", e.target.value)}
                        />
                      </PassengerField>

                      <PassengerField label="Last Name" error={errors[`${i}_lastName`]}>
                        <input
                          className={inputCls}
                          placeholder="As on passport"
                          value={p.lastName}
                          onChange={(e) => updatePassenger(i, "lastName", e.target.value)}
                        />
                      </PassengerField>

                      <PassengerField label="Date of Birth">
                        <input
                          type="date"
                          className={inputCls}
                          value={p.dob}
                          onChange={(e) => updatePassenger(i, "dob", e.target.value)}
                        />
                      </PassengerField>

                      <PassengerField label="Passport Number" error={errors[`${i}_passport`]}>
                        <input
                          className={inputCls}
                          placeholder="e.g. A12345678"
                          value={p.passport}
                          onChange={(e) => updatePassenger(i, "passport", e.target.value.toUpperCase())}
                        />
                      </PassengerField>

                      <PassengerField label="Passport Expiry">
                        <input
                          type="date"
                          className={inputCls}
                          value={p.passportExpiry}
                          onChange={(e) => updatePassenger(i, "passportExpiry", e.target.value)}
                        />
                      </PassengerField>

                      <PassengerField label="Nationality" error={errors[`${i}_nationality`]}>
                        <select
                          className={selectCls}
                          value={p.nationality}
                          onChange={(e) => updatePassenger(i, "nationality", e.target.value)}
                        >
                          {NATIONALITIES.map((n) => <option key={n}>{n}</option>)}
                        </select>
                      </PassengerField>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* STEP 1: Contact Info */}
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="bg-[#0D1B2A] px-5 py-3 flex items-center gap-2">
                  <Phone size={15} className="text-[#C9A84C]" />
                  <span className="text-white font-semibold text-sm">Contact Information</span>
                </div>
                <div className="p-5 space-y-4">
                  <p className="text-gray-500 text-sm">
                    Your booking confirmation and e-tickets will be sent to these details.
                  </p>
                  <PassengerField label="Email Address" error={errors.email}>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        className={`${inputCls} pl-9`}
                        placeholder="your@email.com"
                        value={contact.email}
                        onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                      />
                    </div>
                  </PassengerField>
                  <PassengerField label="Phone Number" error={errors.phone}>
                    <div className="flex gap-2">
                      <select
                        className={`${selectCls} w-28`}
                        value={contact.countryCode}
                        onChange={(e) => setContact((c) => ({ ...c, countryCode: e.target.value }))}
                      >
                        {["+254", "+255", "+256", "+251", "+234", "+27", "+44", "+1", "+971"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        className={`${inputCls} flex-1`}
                        placeholder="700 000 000"
                        value={contact.phone}
                        onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                      />
                    </div>
                  </PassengerField>

                  <div className="bg-[#C9A84C]/10 rounded-xl p-3 flex items-start gap-2">
                    <Shield size={15} className="text-[#C9A84C] shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-600">
                      Your personal information is protected and will only be used for booking purposes.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Review & Pay */}
            {step === 2 && (
              <div className="space-y-5">
                {/* Passenger summary */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-[#0D1B2A] px-5 py-3 flex items-center gap-2">
                    <User size={15} className="text-[#C9A84C]" />
                    <span className="text-white font-semibold text-sm">Passengers</span>
                  </div>
                  <div className="p-5 space-y-3">
                    {passengers.map((p, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                        <div className="w-8 h-8 rounded-full bg-[#C9A84C]/10 flex items-center justify-center">
                          <User size={14} className="text-[#C9A84C]" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#0D1B2A]">
                            {p.title} {p.firstName} {p.lastName}
                          </div>
                          <div className="text-xs text-gray-400">Passport: {p.passport} · {p.nationality}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mock payment */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="bg-[#0D1B2A] px-5 py-3 flex items-center gap-2">
                    <CreditCard size={15} className="text-[#C9A84C]" />
                    <span className="text-white font-semibold text-sm">Payment</span>
                    <div className="ml-auto flex items-center gap-1 text-[#C9A84C]/60 text-xs">
                      <Lock size={11} /> Secure
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
                      <AlertCircle size={15} className="text-amber-500 shrink-0" />
                      <p className="text-xs text-amber-700">
                        This is a demo booking engine. No real payment will be processed.
                        Integrate your preferred payment gateway (M-Pesa, Stripe, etc.)
                      </p>
                    </div>

                    <PassengerField label="Card Number">
                      <input className={inputCls} placeholder="1234 5678 9012 3456" maxLength={19} />
                    </PassengerField>
                    <div className="grid grid-cols-2 gap-3">
                      <PassengerField label="Expiry">
                        <input className={inputCls} placeholder="MM / YY" maxLength={7} />
                      </PassengerField>
                      <PassengerField label="CVV">
                        <input className={inputCls} placeholder="123" maxLength={4} type="password" />
                      </PassengerField>
                    </div>
                    <PassengerField label="Name on Card">
                      <input className={inputCls} placeholder="Full name as on card" />
                    </PassengerField>

                    <label className="flex items-start gap-3 cursor-pointer mt-2">
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          agreed ? "bg-[#C9A84C] border-[#C9A84C]" : "border-gray-300"
                        }`}
                        onClick={() => setAgreed(!agreed)}
                      >
                        {agreed && <Check size={12} className="text-[#0D1B2A]" />}
                      </div>
                      <span className="text-xs text-gray-600 leading-relaxed">
                        I agree to TravKings'{" "}
                        <a href="https://travkings.com" className="text-[#C9A84C] hover:underline">Terms & Conditions</a>{" "}
                        and{" "}
                        <a href="https://travkings.com" className="text-[#C9A84C] hover:underline">Privacy Policy</a>.
                        I confirm all passenger details are correct.
                      </span>
                    </label>
                    {errors.agree && (
                      <p className="text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.agree}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3 justify-between">
              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm hover:bg-gray-50"
                >
                  <ArrowLeft size={15} /> Back
                </button>
              )}
              <button
                onClick={step === 2 ? handleSubmit : handleNext}
                className="ml-auto gold-gradient text-[#0D1B2A] font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 hover:shadow-lg hover:shadow-[#C9A84C]/30 transition-all"
              >
                {step === 2 ? (
                  <>
                    <Lock size={15} /> Confirm &amp; Pay KES {grandTotal.toLocaleString()}
                  </>
                ) : (
                  <>
                    Continue <ChevronRight size={15} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sidebar — Flight Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-20">
              <div className="bg-[#0D1B2A] px-5 py-3">
                <span className="text-white font-semibold text-sm">Flight Summary</span>
              </div>
              <div className="p-5">
                {/* Route */}
                <div className="flex items-center gap-3 mb-4">
                  <div>
                    <div className="text-2xl font-bold text-[#0D1B2A]">{from}</div>
                    <div className="text-xs text-gray-400">{fromCity}</div>
                  </div>
                  <div className="flex-1 flex flex-col items-center">
                    <div className="text-xs text-gray-400">{duration}</div>
                    <div className="w-full flex items-center gap-1 my-1">
                      <div className="flex-1 h-px bg-gray-200" />
                      <Plane size={12} className="text-[#C9A84C] rotate-90" />
                      <div className="flex-1 h-px bg-gray-200" />
                    </div>
                    <div className="text-xs text-center">
                      {stops === 0 ? (
                        <span className="text-emerald-500 font-medium">Non-stop</span>
                      ) : (
                        <span className="text-amber-500 font-medium">{stops} stop</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#0D1B2A]">{to}</div>
                    <div className="text-xs text-gray-400">{toCity}</div>
                  </div>
                </div>

                <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Flight</span>
                    <span className="font-medium text-[#0D1B2A]">{flightNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Airline</span>
                    <span className="font-medium text-[#0D1B2A]">{airline}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Times</span>
                    <span className="font-medium text-[#0D1B2A]">{dep} → {arr}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date</span>
                    <span className="font-medium text-[#0D1B2A]">{formatDate(departure)}</span>
                  </div>
                  {returnDate && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Return</span>
                      <span className="font-medium text-[#0D1B2A]">{formatDate(returnDate)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cabin</span>
                    <span className="font-medium text-[#0D1B2A]">{cabin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Passengers</span>
                    <span className="font-medium text-[#0D1B2A]">{totalPax}</span>
                  </div>
                </div>

                {/* Price breakdown */}
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5 text-sm">
                  {adults > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>{adults} Adult{adults > 1 ? "s" : ""}</span>
                      <span>KES {(price * adults).toLocaleString()}</span>
                    </div>
                  )}
                  {children > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>{children} Child{children > 1 ? "ren" : ""}</span>
                      <span>KES {Math.round(price * 0.8 * children).toLocaleString()}</span>
                    </div>
                  )}
                  {infants > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>{infants} Infant{infants > 1 ? "s" : ""}</span>
                      <span>KES 0</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-500">
                    <span>Taxes &amp; Fees</span>
                    <span>KES {taxes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#0D1B2A] text-base pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-[#C9A84C]">KES {grandTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                  {[
                    { icon: Shield, text: "Secure payment" },
                    { icon: Star, text: "Price guarantee" },
                    { icon: Check, text: "Instant e-ticket" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2 text-xs text-gray-500">
                      <Icon size={12} className="text-[#C9A84C]" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Need help */}
            <div className="bg-[#0D1B2A] rounded-2xl p-4 text-center">
              <Phone size={20} className="text-[#C9A84C] mx-auto mb-2" />
              <p className="text-white text-sm font-semibold mb-1">Need Help?</p>
              <p className="text-gray-400 text-xs mb-3">Our experts are ready to assist</p>
              <a href="tel:+254700000000" className="block gold-gradient text-[#0D1B2A] font-bold text-sm py-2 rounded-xl">
                +254 700 000 000
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8F6F0]">
          <div className="text-center">
            <Plane size={40} className="text-[#C9A84C] mx-auto mb-3 animate-bounce" />
            <p className="text-gray-500">Loading booking form...</p>
          </div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
