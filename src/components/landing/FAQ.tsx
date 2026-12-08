import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is it really free to post a request?",
    a: "Yes. Posting a buying request costs ₦0 for businesses. You describe what you need once, and verified Lagos suppliers send you quotes directly.",
  },
  {
    q: "How do you verify suppliers on Bethelincovibe TV?",
    a: "Every supplier submits CAC registration details, physical shop or factory address in Lagos (such as Ikeja, Alaba, Trade Fair, Idumota, or Lekki), and verified identity records before receiving the verified mark.",
  },
  {
    q: "How do I pay suppliers, and are there middleman fees?",
    a: "You pay the supplier directly using the terms you agree in chat. Bethelincovibe TV charges zero middleman markup on your wholesale or equipment order.",
  },
  {
    q: "How do you protect buyers from scams and spam calls?",
    a: "Your phone number stays hidden while you compare quotes. Built-in Scam Guard checks flag risky upfront payment requests in chat, and requests are capped at up to 5 quotes so you never get flooded with cold calls.",
  },
  {
    q: "Can suppliers deliver across Lagos and to other Nigerian states?",
    a: "Yes. Many suppliers offer same-day pickup or dispatch across Ikeja, Yaba, Lekki, Victoria Island, Ikorodu, and Apapa, plus inter-state waybill delivery nationwide.",
  },
  {
    q: "How do I join as a verified supplier?",
    a: "Click “Join as a supplier”, submit your business profile, warehouse or shop location, and CAC details. Once approved, you start receiving matching buyer requests in your categories.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="border-t border-neutral-200/70 bg-[#F7F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#7C3AED]">Questions</p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Clear answers on pricing, supplier verification, safety, and delivery.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={item.q}
                className="rounded-3xl border border-neutral-200/80 bg-white shadow-[0_4px_16px_-8px_rgba(15,15,24,0.05)] overflow-hidden"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-['Outfit',sans-serif] text-base font-bold text-[#0F1016] transition-colors hover:bg-neutral-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7C3AED]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#7C3AED]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-neutral-100 px-6 py-4 text-sm sm:text-base leading-relaxed text-neutral-600"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
