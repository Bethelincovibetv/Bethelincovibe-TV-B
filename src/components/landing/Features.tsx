import React from "react";
import { AlertTriangle, Check, Lock, MapPin, PhoneOff } from "lucide-react";

export function Features() {
  return (
    <section id="safety" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#7C3AED]">Trust & speed</p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Built for how business works in Lagos
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Local distance matching, privacy by default, and live scam protection inside every negotiation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Suppliers near you (Map with distance pins) */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(15,15,24,0.07)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]">
                Suppliers near you
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Match with verified stockists in Ikeja, Yaba, Trade Fair, or Lekki so pickup and dispatch stay fast and affordable.
              </p>
            </div>

            {/* Mini Visual: Map with distance pins */}
            <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#F7F7FA]">
              <svg
                viewBox="0 0 400 180"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Stylized Lagos road grid & lagoon */}
                <path
                  d="M0 135 Q 140 110, 260 132 T 400 118 L 400 180 L 0 180 Z"
                  fill="#EDE9FE"
                />
                <path d="M40 0 L 90 180" stroke="#E5E7EB" strokeWidth="3" />
                <path d="M195 0 L 180 180" stroke="#E5E7EB" strokeWidth="4" />
                <path d="M0 72 L 400 58" stroke="#E5E7EB" strokeWidth="3" />
                <path d="M0 110 L 320 105" stroke="#E5E7EB" strokeWidth="2" />
                <circle
                  cx="188"
                  cy="88"
                  r="48"
                  fill="none"
                  stroke="#7C3AED"
                  strokeOpacity="0.2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Pins */}
              <div className="absolute top-5 left-6 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-800 shadow-xs">
                <MapPin className="h-3 w-3 text-[#7C3AED]" />
                <span>Ikeja · 2.1 km</span>
              </div>

              <div className="absolute top-16 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#0F1016] px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                <span>You · Yaba</span>
              </div>

              <div className="absolute bottom-5 right-6 flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-800 shadow-xs">
                <MapPin className="h-3 w-3 text-[#DB2777]" />
                <span>Lekki · 8.4 km</span>
              </div>
            </div>
          </div>

          {/* Card 2: No strange calls */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(15,15,24,0.07)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]">
                No strange calls
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Your phone number stays private. Compare quotes in-app and only share contact details once you agree on a supplier.
              </p>
            </div>

            {/* Mini Visual: Hidden Phone UI */}
            <div className="rounded-2xl border border-neutral-200/80 bg-[#F7F7FA] p-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-white p-3 border border-neutral-200/70">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                    <PhoneOff className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral-900">
                      Your Phone Number
                    </p>
                    <p className="text-xs text-neutral-500 tabular-nums">
                      +234 80• ••• ••42
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <Lock className="h-3 w-3" /> Hidden
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-neutral-600 px-1">
                <span>Revealed only when you click “Accept deal”</span>
                <span className="font-semibold text-[#7C3AED]">Protected</span>
              </div>
            </div>
          </div>

          {/* Card 3: Scam guard in every chat */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(15,15,24,0.07)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]">
                Scam guard in every chat
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Automatic alerts flag risky upfront payment requests, and one tap reports suspicious behaviour to our Lagos moderation desk.
              </p>
            </div>

            {/* Mini Visual: Chat message + Warning bubble */}
            <div className="rounded-2xl border border-neutral-200/80 bg-[#F7F7FA] p-4 space-y-2.5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-800 shadow-2xs">
                “Send 50% first to this personal OPay number before we bring the machine.”
              </div>

              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-950 space-y-1">
                  <p className="font-bold">Scam Guard Warning</p>
                  <p className="text-[11px] leading-snug text-amber-900">
                    Requests for upfront transfers to personal accounts carry risk. Verify CAC company account or pay on inspection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Negotiate like the market */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(15,15,24,0.07)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]">
                Negotiate like the market
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Send counter-offers cleanly in one tap, lock in your final bulk price, and save thousands on every restock.
              </p>
            </div>

            {/* Mini Visual: Counter-offer flow */}
            <div className="rounded-2xl border border-neutral-200/80 bg-[#F7F7FA] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-neutral-200/80 p-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-semibold text-neutral-400 line-through tabular-nums">
                    ₦500,000
                  </span>
                  <span aria-hidden="true" className="text-neutral-400">
                    →
                  </span>
                  <span className="font-['Outfit',sans-serif] text-xl font-extrabold text-[#0F1016] tabular-nums">
                    ₦450,000
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <Check className="h-3.5 w-3.5" /> Agreed
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-neutral-600 px-1 tabular-nums">
                <span>You saved ₦50,000 (10%)</span>
                <span className="font-semibold text-[#DB2777]">0% middleman fee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
