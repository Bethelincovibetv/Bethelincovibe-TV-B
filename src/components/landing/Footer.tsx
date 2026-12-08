import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#DB2777] text-white">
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
              <span className="font-['Outfit',sans-serif] text-lg font-bold tracking-tight text-[#0F1016]">
                Bethelincovibe TV
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
              Connecting Lagos businesses with verified suppliers, wholesale benchmarks, and practical startup playbooks.
            </p>

            {/* Clean inline SVG social links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bethelincovibe TV on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bethelincovibe TV on X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bethelincovibe TV on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-[#DB2777] hover:text-[#DB2777]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#0F1016]">Platform</h3>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li>
                <Link to="/businesses" className="hover:text-[#0F1016] transition-colors">
                  Find suppliers
                </Link>
              </li>
              <li>
                <Link to="/businesses/list" className="hover:text-[#0F1016] transition-colors">
                  Become a supplier
                </Link>
              </li>
              <li>
                <Link to="/dashboard/my-requests" className="hover:text-[#0F1016] transition-colors">
                  Post a request
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#0F1016] transition-colors">
                  Wholesale marketplace
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#0F1016] transition-colors">
                  Startup playbooks &amp; guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Lagos Hubs */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#0F1016]">Lagos Supply Hubs</h3>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li>Ikeja Industrial &amp; Computer Village</li>
              <li>Trade Fair &amp; Alaba International</li>
              <li>Idumota, Balogun &amp; Mile 12</li>
              <li>Yaba, Ojota &amp; Ikorodu</li>
              <li>Lekki, Apapa &amp; Victoria Island</li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-[#0F1016]">Support &amp; Legal</h3>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li>
                <Link to="/support" className="hover:text-[#0F1016] transition-colors">
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0F1016] transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#0F1016] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-[#0F1016] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p className="font-medium text-neutral-700">
            Made in Lagos for Nigerian businesses.
          </p>
          <p>© {new Date().getFullYear()} Bethelincovibe TV. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
