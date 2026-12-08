import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Lock, ShieldCheck, Star } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

interface HeroProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

const rotatingWords = [
  "packaging",
  "a pure water machine",
  "bulk rice",
  "branded shirts",
  "a POS printer",
  "solar for your shop",
];

export function Hero({ onOpenRequestModal }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const scrollToPlaybooks = () => {
    const el = document.querySelector("#playbooks");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#7C3AED]/10 via-[#DB2777]/10 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Subheadline, CTAs, Trust items */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-4">
              <h1 className="font-['Outfit',sans-serif] text-[36px] leading-[1.08] font-extrabold tracking-tight text-[#0F1016] sm:text-5xl lg:text-[58px] [text-wrap:balance]">
                <span className="block">Need</span>
                <span className="relative mt-1 block min-h-[1.25em] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -18 }
                      }
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block bg-gradient-to-r from-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent pb-1"
                    >
                      {rotatingWords[wordIndex]}?
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="max-w-xl text-lg font-medium leading-relaxed text-neutral-700 sm:text-xl">
                Tell us once. Verified Lagos suppliers send you prices.
              </p>

              <p className="text-sm font-medium text-neutral-500">
                From one carton to a full container.
              </p>
            </div>

            {/* Dual CTA row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenRequestModal(
                    `I need quotes for ${rotatingWords[wordIndex]} in Lagos.`
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#DB2777] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(124,58,237,0.45)] transition-all duration-150 hover:opacity-95 hover:shadow-[0_16px_34px_-8px_rgba(219,39,119,0.45)] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                <span>Get supplier quotes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToPlaybooks}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-base font-semibold text-neutral-900 shadow-xs transition-colors hover:bg-neutral-50 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                Browse playbooks
              </button>
            </div>

            {/* Trust items */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm font-medium text-neutral-600">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#7C3AED] shrink-0" aria-hidden="true" />
                <span>CAC-verified suppliers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#DB2777] shrink-0" aria-hidden="true" />
                <span>Your number stays private</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Free to post</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Tilted iPhone Mockup + Floating Card */}
          <div className="lg:col-span-5 flex justify-center pt-4 lg:pt-0">
            <PhoneMockup
              tiltAngle={{ rotateX: 5, rotateY: -12, rotateZ: 1 }}
              floating
              floatingCardPosition="bottom-left"
              floatingCard={
                <div className="rounded-2xl border border-neutral-200/80 bg-white px-4 py-3 shadow-[0_14px_32px_-8px_rgba(15,15,24,0.18)] max-w-[235px]">
                  <p className="text-[11px] font-medium text-neutral-500">
                    New quote · just now
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#0F1016]">
                    Chidi got 4 quotes before noon
                  </p>
                </div>
              }
            >
              {/* App Screen inside Hero Phone */}
              <div className="px-4 pt-2 pb-3 space-y-3 bg-gradient-to-b from-[#FAF8FF] to-white">
                {/* Screen Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold text-[#7C3AED]">
                      Active Request · Ikeja
                    </p>
                    <h2 className="text-[13px] font-bold text-neutral-900 leading-snug">
                      Packaging supplier in Ikeja
                    </h2>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                    4 quotes
                  </span>
                </div>

                {/* Highlighted Quote Card */}
                <div className="rounded-2xl border border-[#7C3AED]/25 bg-white p-3 shadow-sm space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-neutral-900">
                        PrimePack Industries Ltd
                      </p>
                      <p className="text-[10px] text-neutral-500">
                        Ikeja Industrial · CAC verified
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[10px] font-semibold text-amber-600 shrink-0">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="tabular-nums">4.9</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between border-t border-neutral-100 pt-2">
                    <div>
                      <p className="text-base font-extrabold tracking-tight text-[#0F1016] tabular-nums">
                        ₦380,000
                      </p>
                      <p className="text-[10px] text-neutral-500 tabular-nums">
                        5,000 units · 3-day delivery
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-[#7C3AED]">
                      Best price
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenRequestModal(
                        "Need a packaging supplier in Ikeja for 5,000 units around ₦380,000."
                      )
                    }
                    className="w-full rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#DB2777] py-2 text-[11px] font-semibold text-white"
                  >
                    Compare & Chat
                  </button>
                </div>

                {/* Second supplier quote preview */}
                <div className="rounded-2xl border border-neutral-200/80 bg-white p-2.5 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-neutral-800">
                      Lagos Poly &amp; Print
                    </span>
                    <span className="font-bold text-neutral-900 tabular-nums">
                      ₦415,000
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-500 tabular-nums">
                    Ojota · 5,000 units · Ready in 4 days
                  </p>
                </div>

                {/* Third supplier quote preview */}
                <div className="rounded-2xl border border-neutral-200/80 bg-white p-2.5 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-neutral-800">
                      Mainland Carton Hub
                    </span>
                    <span className="font-bold text-neutral-900 tabular-nums">
                      ₦430,000
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-500 tabular-nums">
                    Mushin · 5,000 units · Free sample
                  </p>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
