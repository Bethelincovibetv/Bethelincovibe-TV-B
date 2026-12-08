import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

const incomingRequests = [
  {
    title: "3,000 Corrugated Pizza Boxes",
    area: "Ikeja",
    budget: "₦420,000",
    time: "2m ago",
    slotsLeft: "3 quote slots left",
  },
  {
    title: "2-Deck Gas Bakery Oven",
    area: "Ikorodu",
    budget: "₦1,850,000",
    time: "14m ago",
    slotsLeft: "2 quote slots left",
  },
  {
    title: "5kVA Hybrid Solar + Installation",
    area: "Victoria Island",
    budget: "₦1,550,000",
    time: "28m ago",
    slotsLeft: "4 quote slots left",
  },
];

export function SupplierCTA() {
  return (
    <section id="supplier-cta" className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7C3AED] via-[#A21CAF] to-[#DB2777] px-6 py-12 text-white shadow-[0_24px_60px_-20px_rgba(124,58,237,0.45)] sm:px-10 lg:px-14 lg:py-16">
          {/* Subtle decorative highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Action */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <p className="text-sm font-semibold text-white/85">
                For Lagos wholesalers, factories &amp; distributors
              </p>
              <h2 className="font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] leading-[1.12] [text-wrap:balance]">
                Sell to businesses? Buyers near you are asking.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Verify your CAC business profile once, pick your supply categories, and send quotes directly to real buyers in Ikeja, Lekki, Yaba, Trade Fair, and Apapa.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  to="/businesses/list"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-[#0F1016] shadow-md transition-transform duration-150 hover:bg-neutral-50 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#7C3AED]"
                >
                  <span>Join as a supplier</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-sm font-medium text-white/85">
                  No middleman commission on deals
                </span>
              </div>
            </div>

            {/* Right 3D Phone showing Incoming Requests */}
            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup
                tiltAngle={{ rotateX: 5, rotateY: -10, rotateZ: 1 }}
                floating
                widthClassName="w-[266px] sm:w-[282px]"
              >
                <div className="px-4 py-3 space-y-2.5 bg-[#FAF8FF]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-[#7C3AED]">
                        Supplier Radar · Lagos
                      </p>
                      <h3 className="text-xs font-extrabold text-neutral-900">
                        Incoming buyer requests
                      </h3>
                    </div>
                    <span className="rounded-lg bg-white border border-neutral-200 px-2 py-0.5 text-[10px] font-bold text-neutral-800">
                      Live
                    </span>
                  </div>

                  {incomingRequests.map((req, idx) => (
                    <div
                      key={req.title}
                      className={`rounded-2xl border bg-white p-2.5 space-y-1.5 ${
                        idx === 0
                          ? "border-[#7C3AED]/40 shadow-sm"
                          : "border-neutral-200/80"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[9.5px] text-neutral-500">
                        <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
                          <MapPin className="h-2.5 w-2.5 text-[#DB2777]" />
                          {req.area}
                        </span>
                        <span>{req.time}</span>
                      </div>

                      <p className="text-[11px] font-bold text-neutral-900 leading-snug">
                        {req.title}
                      </p>

                      <div className="flex items-center justify-between pt-0.5">
                        <span className="text-[11px] font-extrabold text-[#0F1016] tabular-nums">
                          Budget {req.budget}
                        </span>
                        <span className="text-[9.5px] font-semibold text-[#7C3AED]">
                          Send quote →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
