import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const marqueeItems = [
  "Packaging suppliers in Ikeja",
  "Food wholesalers in Mile 12",
  "Electronics in Alaba",
  "Fabric in Balogun",
  "Printing in Ojota",
  "Solar installers in Lekki",
  "Logistics agents in Apapa",
  "Bakery equipment in Trade Fair",
];

const statCards = [
  {
    value: "40+",
    label: "supplier categories",
    detail: "From raw materials to packaging, machines, and wholesale stock.",
  },
  {
    value: "₦0",
    label: "to post a request",
    detail: "Describe what you need once and receive quotes with zero listing fee.",
  },
  {
    value: "Up to 5 quotes",
    label: "so suppliers reply fast",
    detail: "Capped per request so serious Lagos vendors respond without spam.",
  },
];

export function Marquee() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-y border-neutral-200/70 bg-[#F7F7FA] py-10 sm:py-12 overflow-hidden">
      {/* Infinite Horizontal Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge fade gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#F7F7FA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#F7F7FA] to-transparent"
        />

        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4">
            {marqueeItems.slice(0, 5).map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-neutral-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 shadow-2xs"
              >
                {item}
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className="flex w-max gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 32,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-4"
              >
                {marqueeItems.map((item) => (
                  <div
                    key={`${dupIndex}-${item}`}
                    className="whitespace-nowrap rounded-2xl border border-neutral-200/80 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 shadow-[0_2px_10px_-4px_rgba(15,15,24,0.06)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Stat Cards Row */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statCards.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-[0_6px_24px_-10px_rgba(15,15,24,0.06)]"
            >
              <p className="font-['Outfit',sans-serif] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1016] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-bold text-[#7C3AED]">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-600">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
