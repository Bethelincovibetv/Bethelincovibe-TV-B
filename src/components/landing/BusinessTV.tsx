import React, { useState } from "react";
import { Play, X } from "lucide-react";

interface BusinessTVProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

interface VideoStory {
  id: string;
  title: string;
  location: string;
  duration: string;
  accentGradient: string;
  summary: string;
  takeaways: string[];
  quotePrompt: string;
}

const stories: VideoStory[] = [
  {
    id: "packaging-factory",
    title: "Inside a Lagos packaging factory",
    location: "Ikeja Industrial Estate",
    duration: "04:18",
    accentGradient: "from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]",
    summary:
      "See how minimum order quantities work for custom cartons and printed pouches, and why factory specs cut unit costs by 28%.",
    takeaways: [
      "Standard 5-ply carton MOQ starts from 500 pieces",
      "Plate printing costs drop sharply at 2,000+ units",
      "Always request GSM weight confirmation before payment",
    ],
    quotePrompt: "Need quotes for custom printed packaging cartons in Ikeja.",
  },
  {
    id: "bakery-oven",
    title: "How I sourced my first bakery oven",
    location: "Trade Fair Complex",
    duration: "05:02",
    accentGradient: "from-[#DB2777] via-[#BE185D] to-[#831843]",
    summary:
      "A Surulere baker walks through comparing gas vs electric deck ovens, testing burners on-site, and negotiating delivery.",
    takeaways: [
      "Gas 2-deck ovens reduce diesel generator load by half",
      "Test thermostat shutoff before leaving the dealer warehouse",
      "Bundle dough mixer + pans for better package pricing",
    ],
    quotePrompt: "Need quotes for a 2-deck commercial bakery oven in Lagos.",
  },
  {
    id: "pure-water-nylon",
    title: "Pricing pure water nylon & sealing rolls",
    location: "Mushin & Agege",
    duration: "03:45",
    accentGradient: "from-[#4F46E5] via-[#7C3AED] to-[#A21CAF]",
    summary:
      "Understand micron thickness, NAFDAC-compliant inks, and how wholesale roll pricing works across Lagos printers.",
    takeaways: [
      "Compare price per kilogram rather than price per roll",
      "Confirm food-grade virgin film vs recycled film",
      "Ask for 48-hour lead time on repeat cylinder plates",
    ],
    quotePrompt: "Need quotes for 500kg printed pure water nylon rolls in Lagos.",
  },
  {
    id: "alaba-solar",
    title: "Inspecting solar inverters in Alaba",
    location: "Alaba International",
    duration: "06:10",
    accentGradient: "from-[#9333EA] via-[#DB2777] to-[#E11D48]",
    summary:
      "How shop owners size a 5kVA solar setup for freezers and POS desks without overpaying for mismatched batteries.",
    takeaways: [
      "Match MPPT charge controller capacity to panel wattage",
      "Verify serial numbers & 24-month distributor warranty",
      "Separate installation labour quotes from hardware quotes",
    ],
    quotePrompt: "Need quotes for a 5kVA shop solar inverter and battery setup in Lagos.",
  },
];

export function BusinessTV({ onOpenRequestModal }: BusinessTVProps) {
  const [activeStory, setActiveStory] = useState<VideoStory | null>(null);

  return (
    <section className="border-y border-neutral-200/70 bg-[#F7F7FA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#DB2777]">Business TV</p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Real factory tours and sourcing breakdowns across Lagos
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Short field episodes showing real equipment, wholesale markets, and how Lagos founders verify quality.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(story)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200/80 bg-white text-left shadow-[0_6px_22px_-10px_rgba(15,15,24,0.07)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-12px_rgba(15,15,24,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              {/* Pure CSS/SVG Thumbnail */}
              <div
                className={`relative aspect-[16/10] w-full bg-gradient-to-br ${story.accentGradient} p-4 flex flex-col justify-between overflow-hidden`}
              >
                {/* Decorative geometric factory/studio SVG lines */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                  viewBox="0 0 320 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="270" cy="40" r="70" stroke="white" strokeWidth="1.5" />
                  <circle cx="270" cy="40" r="42" stroke="white" strokeWidth="1" />
                  <path d="M0 160 L120 120 L210 145 L320 95" stroke="white" strokeWidth="2" />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-white/90">
                  <span>{story.location}</span>
                  <span className="rounded-md bg-black/35 px-2 py-0.5 font-semibold tabular-nums backdrop-blur-xs">
                    {story.duration}
                  </span>
                </div>

                {/* Centered Play Button */}
                <div className="relative z-10 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F1016] shadow-lg transition-transform duration-150 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10 text-[11px] font-semibold text-white/85">
                  Bethelincovibe Business TV
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-['Outfit',sans-serif] text-base font-bold leading-snug text-[#0F1016] group-hover:text-[#7C3AED] transition-colors">
                  {story.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                  {story.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Episode Preview Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#7C3AED]">
                  {activeStory.location} · {activeStory.duration}
                </p>
                <h3
                  id="tv-modal-title"
                  className="mt-1 font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]"
                >
                  {activeStory.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close episode notes"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`rounded-2xl bg-gradient-to-br ${activeStory.accentGradient} p-5 text-white space-y-2`}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                Episode Highlights
              </p>
              <p className="text-sm leading-relaxed text-white/95">
                {activeStory.summary}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-neutral-900">
                Key sourcing takeaways
              </p>
              <ul className="space-y-1.5 text-sm text-neutral-700">
                {activeStory.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  const prompt = activeStory.quotePrompt;
                  setActiveStory(null);
                  onOpenRequestModal(prompt);
                }}
                className="flex-1 min-h-[44px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#DB2777] px-5 text-sm font-semibold text-white shadow-sm"
              >
                Get quotes for this setup
              </button>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="min-h-[44px] rounded-full border border-neutral-200 px-5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
