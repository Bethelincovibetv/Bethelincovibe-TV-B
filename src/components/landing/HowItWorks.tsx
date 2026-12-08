import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Camera, ShieldAlert, Star } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

const steps = [
  {
    number: "01",
    title: "Say what you need",
    description:
      "Quantity, budget, photos, mostly taps. Post once in under a minute without calling ten different numbers.",
    tilt: { rotateX: 5, rotateY: 10, rotateZ: -1 },
    screen: (
      <div className="px-4 py-3 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-[#7C3AED]">Step 1 of 4</span>
          <span className="text-[10px] font-medium text-neutral-400">Draft</span>
        </div>
        <h3 className="text-sm font-bold text-neutral-900">
          What do you want to buy?
        </h3>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-2.5 text-[11px] font-medium text-neutral-800">
          1,000 Branded Nylon Carrier Bags
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-2">
            <p className="text-[9px] text-neutral-500">Quantity</p>
            <p className="text-xs font-bold text-neutral-900 tabular-nums">1,000 pcs</p>
          </div>
          <div className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-2">
            <p className="text-[9px] text-neutral-500">Budget</p>
            <p className="text-xs font-bold text-neutral-900 tabular-nums">₦50,000</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-neutral-300 px-3 py-2 text-[11px] text-neutral-600">
          <Camera className="h-3.5 w-3.5 text-[#7C3AED]" />
          <span>2 sample photos attached</span>
        </div>
        <div className="rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#DB2777] py-2 text-center text-[11px] font-semibold text-white">
          Send to verified suppliers
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Suppliers send prices",
    description:
      "Compare side by side, best price marked. Verified Lagos vendors quote clearly with delivery timelines.",
    tilt: { rotateX: 5, rotateY: -10, rotateZ: 1 },
    screen: (
      <div className="px-4 py-3 space-y-2.5 bg-[#FAF9FC]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-neutral-900">3 Quotes Received</span>
          <span className="text-[10px] font-semibold text-[#7C3AED]">Compare</span>
        </div>

        <div className="rounded-2xl border-2 border-[#7C3AED] bg-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#7C3AED]">Best price</span>
            <span className="text-[10px] text-neutral-500">Ikeja</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-[11px] font-bold text-neutral-900">Lagos Flexo Ltd</span>
            <span className="text-sm font-extrabold text-neutral-900 tabular-nums">₦45,000</span>
          </div>
          <p className="text-[10px] text-neutral-500 tabular-nums">2-day delivery · 4.9★</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-neutral-800">Mushin Pack Hub</span>
            <span className="text-xs font-bold text-neutral-900 tabular-nums">₦52,000</span>
          </div>
          <p className="text-[10px] text-neutral-500 tabular-nums">3-day delivery · 4.7★</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-neutral-800">Idumota Bags Co.</span>
            <span className="text-xs font-bold text-neutral-900 tabular-nums">₦55,000</span>
          </div>
          <p className="text-[10px] text-neutral-500 tabular-nums">Next-day pickup · 4.8★</p>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Chat and negotiate",
    description:
      "Counter-offer, scam warnings, report in one tap. Keep your phone number hidden until you agree on a deal.",
    tilt: { rotateX: 5, rotateY: 10, rotateZ: -1 },
    screen: (
      <div className="px-4 py-3 space-y-2.5 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
          <div>
            <p className="text-[11px] font-bold text-neutral-900">Lagos Flexo Ltd</p>
            <p className="text-[9px] text-emerald-600 font-semibold">Number hidden · Safe chat</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-1 text-[9px] font-semibold text-rose-700">
            <ShieldAlert className="h-3 w-3" /> Report
          </span>
        </div>

        <div className="space-y-2 text-[10px]">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-neutral-100 px-3 py-2 text-neutral-800">
            We can supply 1,000 pcs at ₦45,000 total.
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#7C3AED] px-3 py-2 text-white font-medium tabular-nums">
            Counter-offer: ₦42,500 if we pick up in Ikeja tomorrow?
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-2 flex items-start gap-1.5 text-[9.5px] text-amber-900">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
            <span>Scam guard: Never pay into an unverified personal account.</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    title: "Buy and rate",
    description:
      "Pay the supplier directly, no middleman fees, honest reviews. Rate your supplier so other Lagos buyers know who delivers.",
    tilt: { rotateX: 5, rotateY: -10, rotateZ: 1 },
    screen: (
      <div className="px-4 py-3 space-y-3 bg-white text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold text-neutral-900">Deal Agreed · ₦42,500</p>
          <p className="text-[10px] text-neutral-500 mt-0.5 tabular-nums">
            ₦0 middleman fee · Paid supplier directly
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-2.5 text-left space-y-1.5">
          <p className="text-[10px] font-semibold text-neutral-700">Rate Lagos Flexo Ltd</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-[10px] text-neutral-600">
            “Print quality was sharp and pickup in Ikeja was ready on time.”
          </p>
        </div>
      </div>
    ),
  },
];

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#7C3AED]">How it works</p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            From request to supplier delivery in four clear steps
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Built for how Nigerian businesses actually source, compare, and close deals.
          </p>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {steps.map((step, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Text Block */}
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-['Outfit',sans-serif] text-sm font-extrabold tracking-tight text-[#7C3AED] tabular-nums">
                      Step {step.number}
                    </span>
                    <span className="h-px w-10 bg-neutral-200" aria-hidden="true" />
                  </div>
                  <h3 className="font-['Outfit',sans-serif] text-2xl font-bold tracking-tight text-[#0F1016] sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="max-w-lg text-base leading-relaxed text-neutral-600">
                    {step.description}
                  </p>
                </div>

                {/* 3D Phone Mockup */}
                <div
                  className={`lg:col-span-6 flex justify-center ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <PhoneMockup
                    tiltAngle={step.tilt}
                    floating={false}
                    widthClassName="w-[262px] sm:w-[276px]"
                  >
                    {step.screen}
                  </PhoneMockup>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
