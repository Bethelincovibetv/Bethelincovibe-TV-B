import React, { useState } from "react";
import SEO from "@/components/SEO";
import { PAGE_OG_IMAGES } from "@/lib/seo";
import PostRequestModal from "@/components/requests/PostRequestModal";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Playbooks } from "@/components/landing/Playbooks";
import { Categories } from "@/components/landing/Categories";
import { Prices } from "@/components/landing/Prices";
import { Features } from "@/components/landing/Features";
import { BusinessTV } from "@/components/landing/BusinessTV";
import { Testimonials } from "@/components/landing/Testimonials";
import { SupplierCTA } from "@/components/landing/SupplierCTA";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

export default function Index() {
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState("");

  const handleOpenRequestModal = (prompt = "") => {
    setInitialPrompt(prompt);
    setRequestModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F1016] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#7C3AED]/15 selection:text-[#7C3AED]">
      <SEO
        title="Bethelincovibe TV — Get Verified Lagos Supplier Quotes & Business Playbooks"
        description="Tell us what your business needs once. Verified Lagos suppliers send you prices, while step-by-step playbooks show entrepreneurs exactly what equipment to buy."
        image={PAGE_OG_IMAGES.home()}
        url="/"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Bethelincovibe TV",
          url: "https://bethelincovibetv.com",
          description:
            "B2B procurement and business playbooks platform in Lagos, Nigeria.",
        }}
      />

      {/* 1. Sticky Header */}
      <Header onOpenRequestModal={handleOpenRequestModal} />

      <main>
        {/* 2. Hero */}
        <Hero onOpenRequestModal={handleOpenRequestModal} />

        {/* 3. Infinite-scroll Marquee + Stats */}
        <Marquee />

        {/* 4. How It Works (4 steps) */}
        <HowItWorks />

        {/* 5. Start with a Playbook */}
        <Playbooks onOpenRequestModal={handleOpenRequestModal} />

        {/* 6. Supplier Categories */}
        <Categories onOpenRequestModal={handleOpenRequestModal} />

        {/* 7. Know the Price Before You Ask */}
        <Prices onOpenRequestModal={handleOpenRequestModal} />

        {/* 8. Built for How Business Works in Lagos */}
        <Features />

        {/* 9. Business TV Strip */}
        <BusinessTV onOpenRequestModal={handleOpenRequestModal} />

        {/* 10. Testimonials */}
        <Testimonials />

        {/* 11. Supplier CTA Band */}
        <SupplierCTA />

        {/* 12. FAQ Accordion */}
        <FAQ />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Interactive Request Modal */}
      <PostRequestModal
        open={requestModalOpen}
        onOpenChange={setRequestModalOpen}
        initialPrompt={initialPrompt}
      />
    </div>
  );
}
