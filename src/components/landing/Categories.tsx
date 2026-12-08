import React, { useState } from "react";
import {
  Box,
  Cpu,
  Factory,
  Layers,
  Package,
  Printer,
  ShoppingBag,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

interface CategoriesProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

type TabKey =
  | "raw-materials"
  | "equipment"
  | "packaging"
  | "wholesale"
  | "office-tech"
  | "logistics";

interface CategoryCardItem {
  name: string;
  description: string;
  area: string;
  icon: React.ComponentType<{ className?: string }>;
}

const tabs: { key: TabKey; label: string }[] = [
  { key: "raw-materials", label: "Raw materials" },
  { key: "equipment", label: "Equipment & machines" },
  { key: "packaging", label: "Packaging & printing" },
  { key: "wholesale", label: "Wholesale goods" },
  { key: "office-tech", label: "Office & tech" },
  { key: "logistics", label: "Logistics" },
];

const categoryData: Record<TabKey, CategoryCardItem[]> = {
  "raw-materials": [
    {
      name: "Industrial Chemicals & Polymers",
      description: "HDPE/LDPE resins, caustic soda, fragrance oils, and food-grade inputs.",
      area: "Ikeja & Apapa",
      icon: Layers,
    },
    {
      name: "Bakery & Food Processing Inputs",
      description: "Bulk flour, palm oil, refined sugar, cocoa powder, and stabilizers.",
      area: "Idumota & Mile 12",
      icon: ShoppingBag,
    },
    {
      name: "Textiles, Cotton & Trims",
      description: "Ankara bolts, plain jersey cotton, zippers, buttons, and interfacing.",
      area: "Balogun & Yaba",
      icon: Box,
    },
    {
      name: "Aluminium, Steel & Building Profiles",
      description: "Roofing coils, stainless sheets, PVC pipes, and timber supplies.",
      area: "Trade Fair & Ikorodu",
      icon: Factory,
    },
  ],
  equipment: [
    {
      name: "Pure Water & Bottling Lines",
      description: "Sachet sealing machines, bottle blowing units, UV & RO filters.",
      area: "Ikeja & Agege",
      icon: Factory,
    },
    {
      name: "Bakery Ovens & Mixers",
      description: "Gas deck ovens, rotary ovens, spiral dough mixers, and provers.",
      area: "Trade Fair & Ikeja",
      icon: Wrench,
    },
    {
      name: "Solar Inverters & Lithium Banks",
      description: "5kVA–20kVA hybrid inverters, tubular & LiFePO4 battery setups.",
      area: "Alaba & Victoria Island",
      icon: Zap,
    },
    {
      name: "Garment & Tailoring Machinery",
      description: "Industrial straight-stitch, overlock, embroidery, and steam presses.",
      area: "Yaba & Surulere",
      icon: Layers,
    },
  ],
  packaging: [
    {
      name: "Branded Nylon & Carrier Bags",
      description: "Custom die-cut, loop-handle, and takeaway polythene bags.",
      area: "Idumota & Mushin",
      icon: Package,
    },
    {
      name: "Corrugated Shipping Cartons",
      description: "Double-wall delivery boxes, pizza boxes, and custom mailer cartons.",
      area: "Ikeja Industrial",
      icon: Box,
    },
    {
      name: "Product Labels, Stickers & Pouches",
      description: "Waterproof BOPP labels, stand-up pouches, and tamper-evident seals.",
      area: "Ojota & Somolu",
      icon: Printer,
    },
    {
      name: "Branded Apparel & Merch",
      description: "Screen-printed T-shirts, staff polos, caps, and tote bags in bulk.",
      area: "Yaba & Ikeja",
      icon: ShoppingBag,
    },
  ],
  wholesale: [
    {
      name: "Grains, Rice & Staples",
      description: "50kg rice bags, beans, garri, vegetable oil kegs, and carton noodles.",
      area: "Mile 12 & Daleko",
      icon: ShoppingBag,
    },
    {
      name: "Supermarket & Provision Stock",
      description: "Beverages, toiletries, detergents, and packaged snacks by pallet.",
      area: "Trade Fair & Idumota",
      icon: Package,
    },
    {
      name: "Beauty, Cosmetics & Hair Care",
      description: "Wholesale skincare containers, shea butter, and salon supplies.",
      area: "Trade Fair",
      icon: Layers,
    },
    {
      name: "Phone Accessories & Consumer Goods",
      description: "Chargers, power banks, cables, and retail electronics in cartons.",
      area: "Ikeja & Alaba",
      icon: Cpu,
    },
  ],
  "office-tech": [
    {
      name: "POS Terminals & Receipt Printers",
      description: "Thermal receipt printers, barcode scanners, cash drawers, and rolls.",
      area: "Computer Village, Ikeja",
      icon: Cpu,
    },
    {
      name: "Office Desks, Chairs & Shelving",
      description: "Gondola supermarket racks, ergonomic desks, and steel cabinets.",
      area: "Lekki & Ikeja",
      icon: Box,
    },
    {
      name: "Business Laptops & CCTV Kits",
      description: "Refurbished & new laptops, NVR camera kits, and UPS backups.",
      area: "Ikeja & Victoria Island",
      icon: Zap,
    },
    {
      name: "Signage & LED Shop Displays",
      description: "3D acrylic illuminated signboards, roll-up banners, and menu boards.",
      area: "Ojota & Yaba",
      icon: Printer,
    },
  ],
  logistics: [
    {
      name: "Same-Day Lagos Dispatch Riders",
      description: "Mainland-to-Island fleet contracts for e-commerce and food brands.",
      area: "Yaba, Ikeja & Lekki",
      icon: Truck,
    },
    {
      name: "Haulage Vans & Flatbed Trucks",
      description: "3-ton to 30-ton trucks for factory goods and wholesale stock moves.",
      area: "Apapa & Ikorodu",
      icon: Factory,
    },
    {
      name: "Port Clearing & Import Forwarding",
      description: "Air & sea freight clearing from Tin Can and Apapa ports.",
      area: "Apapa & Victoria Island",
      icon: Box,
    },
    {
      name: "Cold-Chain & Inter-State Cargo",
      description: "Temperature-controlled delivery and daily waybills across Nigeria.",
      area: "Ikeja & Trade Fair",
      icon: Package,
    },
  ],
};

export function Categories({ onOpenRequestModal }: CategoriesProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("raw-materials");
  const cards = categoryData[activeTab];

  return (
    <section id="categories" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#7C3AED]">
            Supplier categories
          </p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Every major Lagos supply hub in one place
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Select a category to browse suppliers or tap any card to request quotes directly.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Supplier categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`whitespace-nowrap shrink-0 min-h-[42px] rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  isActive
                    ? "bg-[#0F1016] text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div
          role="tabpanel"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.name}
                type="button"
                onClick={() =>
                  onOpenRequestModal(
                    `Looking for verified suppliers of ${card.name} around ${card.area}, Lagos.`
                  )
                }
                className="group flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-white p-6 text-left shadow-[0_6px_22px_-10px_rgba(15,15,24,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#7C3AED]/40 hover:shadow-[0_14px_30px_-12px_rgba(124,58,237,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#7C3AED] group-hover:to-[#DB2777] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-['Outfit',sans-serif] text-lg font-bold text-[#0F1016] leading-snug">
                    {card.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
                  <span className="font-medium text-neutral-500">{card.area}</span>
                  <span className="font-semibold text-[#7C3AED] group-hover:underline">
                    Request quotes
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
