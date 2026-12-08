import React from "react";
import { ArrowUpRight } from "lucide-react";

interface PricesProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

const benchmarkPrices = [
  {
    item: "1,000 branded nylon bags",
    price: "Usually from ₦45,000",
    hub: "Idumota & Mushin",
    note: "Single-colour print on heavy-gauge carrier nylon",
  },
  {
    item: "An industrial pure water machine",
    price: "Usually from ₦1,650,000",
    hub: "Ikeja & Agege",
    note: "Stainless sachet sealing line + starter spare parts",
  },
  {
    item: "A 50kg bag of rice in bulk",
    price: "Usually from ₦78,000",
    hub: "Mile 12 & Daleko",
    note: "Minimum 10-bag wholesale lot pricing",
  },
  {
    item: "A 5kVA solar setup for a shop",
    price: "Usually from ₦1,450,000",
    hub: "Alaba & Ikeja",
    note: "5kVA inverter, battery bank, panels & installation",
  },
  {
    item: "500 branded T-shirts",
    price: "Usually from ₦1,100,000",
    hub: "Yaba & Surulere",
    note: "180gsm cotton with 2-colour chest & back print",
  },
  {
    item: "A POS + receipt printer",
    price: "Usually from ₦68,000",
    hub: "Computer Village, Ikeja",
    note: "Thermal 80mm receipt printer & retail terminal kit",
  },
];

export function Prices({ onOpenRequestModal }: PricesProps) {
  return (
    <section
      id="prices"
      className="border-y border-neutral-200/70 bg-[#F7F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#DB2777]">Price guide</p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Know the price before you ask
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Real Lagos wholesale benchmarks so you spot fair quotes immediately and negotiate with confidence.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benchmarkPrices.map((entry) => (
            <button
              key={entry.item}
              type="button"
              onClick={() =>
                onOpenRequestModal(
                  `I want supplier quotes for: ${entry.item} (${entry.price}) in ${entry.hub}, Lagos.`
                )
              }
              className="group flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-white p-6 text-left shadow-[0_6px_22px_-10px_rgba(15,15,24,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#7C3AED]/40 hover:shadow-[0_14px_30px_-12px_rgba(124,58,237,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-neutral-500">
                  <span>{entry.hub}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7C3AED]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2.5 font-['Outfit',sans-serif] text-lg font-bold text-[#0F1016]">
                  {entry.item}
                </h3>
                <p className="mt-3 font-['Outfit',sans-serif] text-xl font-extrabold tracking-tight bg-gradient-to-r from-[#7C3AED] to-[#DB2777] bg-clip-text text-transparent tabular-nums">
                  {entry.price}
                </p>
              </div>
              <p className="mt-3 border-t border-neutral-100 pt-3 text-xs text-neutral-600">
                {entry.note}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
