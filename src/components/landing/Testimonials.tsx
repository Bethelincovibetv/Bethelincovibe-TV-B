import React from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "I posted for 3,000 takeaway boxes and branded nylon bags on Tuesday morning. Before 2 PM I had four solid prices from Ikeja and Ojota printers, and saved ₦65,000 against my old vendor.",
    name: "Chidinma Okafor",
    role: "Founder, FreshPack Kitchens",
    area: "Ikeja, Lagos",
    initials: "CO",
  },
  {
    quote:
      "Using the mini-supermarket playbook stopped us from forgetting barcode scanners and gondola end-caps. Every quote came directly into one chat without random people blowing up my personal line.",
    name: "Tunde Bakare",
    role: "Managing Partner, Mainland Drinks & Provisions",
    area: "Yaba, Lagos",
    initials: "TB",
  },
  {
    quote:
      "We needed 500 embroidered staff polos and custom garment mailers in 10 days. Comparing quotes side by side showed who actually had stock in Balogun and Yaba, and delivery arrived on schedule.",
    name: "Amina Bello",
    role: "Owner, Belle & Co. Boutique",
    area: "Lekki, Lagos",
    initials: "AB",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#7C3AED]">
            Lagos business owners
          </p>
          <h2 className="mt-2 font-['Outfit',sans-serif] text-3xl font-extrabold tracking-tight text-[#0F1016] sm:text-4xl [text-wrap:balance]">
            Trusted by founders sourcing across the Mainland and Island
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-12px_rgba(15,15,24,0.07)]"
            >
              <div>
                <Quote
                  className="h-6 w-6 text-[#7C3AED]/40"
                  aria-hidden="true"
                />
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-700">
                  “{t.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-4">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#DB2777] text-xs font-bold text-white"
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F1016] truncate">
                    {t.name}
                  </p>
                  <p className="text-xs text-neutral-500 truncate">
                    {t.role} · {t.area}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
