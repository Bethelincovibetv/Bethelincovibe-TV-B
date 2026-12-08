import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface HeaderProps {
  onOpenRequestModal: (initialPrompt?: string) => void;
}

const navLinks = [
  { label: "Find suppliers", href: "#categories" },
  { label: "Become a supplier", href: "#supplier-cta" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Playbooks", href: "#playbooks" },
  { label: "Prices", href: "#prices" },
  { label: "Safety", href: "#safety" },
];

export function Header({ onOpenRequestModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#DB2777] text-white shadow-sm">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="6" width="18" height="13" rx="3" />
              <path d="M8 3l4 3 4-3" />
              <path d="M10 10.5l4.5 2.5-4.5 2.5v-5z" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="font-['Outfit',sans-serif] text-lg font-bold tracking-tight text-[#111827]">
            Bethelincovibe TV
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-neutral-600 transition-colors hover:text-[#111827] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-md px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Log in + Primary Gradient CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to={user ? "/dashboard" : "/login"}
            className="whitespace-nowrap shrink-0 px-3 py-2 text-sm font-semibold text-neutral-700 hover:text-[#111827] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
          >
            {user ? "Dashboard" : "Log in"}
          </Link>
          <button
            type="button"
            onClick={() => onOpenRequestModal()}
            className="whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#DB2777] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:opacity-95 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
          >
            Post a request
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-800 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-neutral-100 pt-4">
              <Link
                to={user ? "/dashboard" : "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-full border border-neutral-200 bg-white px-4 text-sm font-semibold text-neutral-800 hover:bg-neutral-50"
              >
                {user ? "Dashboard" : "Log in"}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRequestModal();
                }}
                className="flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#DB2777] px-4 text-sm font-semibold text-white shadow-sm"
              >
                Post a request
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
