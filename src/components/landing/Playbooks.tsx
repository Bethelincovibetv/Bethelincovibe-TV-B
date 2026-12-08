import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

interface PlaybooksProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

interface PlaybookItem {
  id: string;
  title: string;
  costRange: string;
  hub: string;
  equipment: string[];
}

const playbooks: PlaybookItem[] = [
  {
    id: "pure-water",
    title: "Start a pure water business",
    costRange: "₦2,800,000 – ₦4,500,000",
    hub: "Ikeja & Agege",
    equipment: [
      "Automatic sachet sealing machine (2,000/hr)",
      "Reverse osmosis & UV water treatment plant",
      "Printed polythene nylon rolls (500kg)",
      "2,000L stainless holding tanks & pump",
    ],
  },
  {
    id: "mini-supermarket",
    title: "Open a mini supermarket",
    costRange: "₦1,900,000 – ₦3,800,000",
    hub: "Idumota & Trade Fair",
    equipment: [
      "Double-sided gondola display shelves (8 bays)",
      "Commercial glass-door beverage chiller",
      "POS terminal, barcode scanner & receipt printer",
      "Starter FMCG & dry food bulk cartons",
    ],
  },
  {
    id: "bakery",
    title: "Start a bakery",
    costRange: "₦2,400,000 – ₦5,200,000",
    hub: "Ikeja & Ikorodu",
    equipment: [
      "Commercial gas/electric deck oven (2-deck)",
      "25kg industrial spiral dough mixer",
      "Stainless steel kneading table & bread pans",
      "50kg bread flour & baking yeast bulk lot",
    ],
  },
  {
    id: "fashion-brand",
    title: "Launch a fashion brand",
    costRange: "₦450,000 – ₦1,400,000",
    hub: "Balogun & Yaba",
    equipment: [
      "Industrial straight-stitch sewing machine",
      "4-thread overlock serger & steam press",
      "Wholesale cotton, Ankara & adire fabric bolts",
      "Custom woven neck labels & branded mailers",
    ],
  },
  {
    id: "printing-business",
    title: "Start a printing business",
    costRange: "₦1,600,000 – ₦3,500,000",
    hub: "Ojota & Somolu",
    equipment: [
      "Large-format vinyl & flex banner printer",
      "Digital colour production press (A3+)",
      "Heavy-duty paper guillotine & laminator",
      "Bulk 300gsm art card & packaging paper stock",
    ],
  },
];

export function Playbooks({ onOpenRequestModal }: PlaybooksProps) {
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>(playbooks[0].id);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    "0": true,
    "1": true,
    "2": true,
    "3": false,
  });
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const activePlaybook =
    playbooks.find((p) => p.id === selectedPlaybookId) || playbooks[0];

  const toggleEquipment = (idx: number) => {
    setCheckedMap((prev) => ({
      ...prev,
      [String(idx)]: !prev[String(idx)],
    }));
  };

  const selectedItems = activePlaybook.equipment.filter(
    (_, idx) => checkedMap[String(idx)] !== false
  );

  const scrollRail = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const offset = direction === "left" ? -320 : 320;
    scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="playbooks"
      className="border-y border-neutral-200/70 bg-[#F7F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7C3AED]">
              Start with a playbook
            </p>
            <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
              See the exact equipment to buy, then request quotes in one click
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Every playbook breaks down Lagos startup costs and verified equipment lists so you never miss a key item.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRail("left")}
              aria-label="Scroll playbooks left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-2xs transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("right")}
              aria-label="Scroll playbooks right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-2xs transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Horizontal Scroll Playbook Cards */}
          <div className="lg:col-span-7 min-w-0">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
            >
              {playbooks.map((playbook) => {
                const isSelected = playbook.id === activePlaybook.id;
                return (
                  <div
                    key={playbook.id}
                    onClick={() => setSelectedPlaybookId(playbook.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPlaybookId(playbook.id);
                      }
                    }}
                    className={`w-[295px] sm:w-[325px] shrink-0 snap-start rounded-3xl border bg-white p-6 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                      isSelected
                        ? "border-[#7C3AED] shadow-[0_14px_34px_-12px_rgba(124,58,237,0.22)]"
                        : "border-neutral-200/80 shadow-[0_6px_20px_-10px_rgba(15,15,24,0.06)] hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-neutral-500">
                      <span>{playbook.hub}</span>
                      {isSelected && (
                        <span className="font-semibold text-[#7C3AED]">
                          Active in phone
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-['Outfit',sans-serif] text-xl font-bold text-[#0F1016]">
                      {playbook.title}
                    </h3>

                    <div className="mt-2">
                      <p className="text-[11px] font-medium text-neutral-500">
                        Typical startup cost range
                      </p>
                      <p className="font-['Outfit',sans-serif] text-base font-extrabold text-[#0F1016] tabular-nums">
                        {playbook.costRange}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-neutral-100 pt-4">
                      {playbook.equipment.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-neutral-700 font-medium leading-snug">
                            {item}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenRequestModal(
                                `Need quotes for "${item}" (${playbook.title}) in ${playbook.hub}, Lagos.`
                              );
                            }}
                            className="shrink-0 whitespace-nowrap rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/5 px-3 py-1.5 text-[11px] font-semibold text-[#7C3AED] transition-colors hover:bg-[#7C3AED] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                          >
                            Get quotes
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Adjacent Phone Mockup showing Checklist turning into Quote Request */}
          <div className="lg:col-span-5 flex justify-center">
            <PhoneMockup
              tiltAngle={{ rotateX: 4, rotateY: -8, rotateZ: 0 }}
              floating={false}
              widthClassName="w-[272px] sm:w-[288px]"
            >
              <div className="px-4 py-3 space-y-3 bg-white">
                <div>
                  <p className="text-[10px] font-semibold text-[#DB2777]">
                    Playbook Checklist → Quote Request
                  </p>
                  <h4 className="text-sm font-bold text-[#0F1016] leading-tight mt-0.5">
                    {activePlaybook.title}
                  </h4>
                  <p className="text-[10px] text-neutral-500 tabular-nums mt-0.5">
                    Est. {activePlaybook.costRange}
                  </p>
                </div>

                <div className="space-y-1.5">
                  {activePlaybook.equipment.map((item, idx) => {
                    const checked = checkedMap[String(idx)] !== false;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleEquipment(idx)}
                        className={`w-full flex items-start gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors ${
                          checked
                            ? "border-[#7C3AED]/30 bg-[#7C3AED]/5"
                            : "border-neutral-200 bg-white opacity-70"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                              : "border-neutral-300 bg-white"
                          }`}
                        >
                          {checked && <Check className="h-2.5 w-2.5" />}
                        </span>
                        <span className="text-[10.5px] font-medium text-neutral-800 leading-snug">
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-neutral-50 border border-neutral-200/80 p-2.5 text-[10px] text-neutral-600 flex items-center justify-between">
                  <span>Selected items</span>
                  <span className="font-bold text-neutral-900 tabular-nums">
                    {selectedItems.length} of {activePlaybook.equipment.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenRequestModal(
                      `Quotes for ${activePlaybook.title}: ${
                        selectedItems.length > 0
                          ? selectedItems.join(", ")
                          : activePlaybook.equipment[0]
                      } in Lagos.`
                    )
                  }
                  className="w-full rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#DB2777] py-2.5 text-[11px] font-semibold text-white shadow-sm hover:opacity-95"
                >
                  Turn checklist into quote request
                </button>
              </div>
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
