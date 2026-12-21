"use client";

import Link from "next/link";
import { VelaLogo } from "@/components/vela-logo";
import { BRAND } from "@/lib/vela-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

function FooterAsterisk({ tone = "charcoal" }: { tone?: "charcoal" | "lime" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-90 ${
        tone === "charcoal"
          ? "bg-charcoal text-lime"
          : "bg-lime text-charcoal"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-3 w-3"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      >
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="5.07" y1="8" x2="18.93" y2="16" />
        <line x1="18.93" y1="8" x2="5.07" y2="16" />
      </svg>
    </span>
  );
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";

  return (
    <footer
      className={`relative overflow-hidden pt-16 pb-28 sm:pt-20 ${
        isLight
          ? "border-t border-line bg-pearl text-ink"
          : "bg-charcoal text-pure"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Top Row: Brand CTA + 3 Orvessa Columns */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <VelaLogo tone={isLight ? "dark" : "light"} compact />
            <p
              className={`mt-5 max-w-[220px] text-lg font-medium leading-[1.3] tracking-[-0.02em] ${
                isLight ? "text-ink" : "text-pure"
              }`}
            >
              Thoughtful dentistry for healthier smiles.
            </p>

            <div className="mt-6">
              <Link
                href="/funnel"
                className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-semibold transition-colors ${
                  isLight
                    ? "bg-charcoal text-pure hover:bg-ink/90"
                    : "bg-lime text-charcoal hover:bg-lime-hover"
                }`}
              >
                <span>Book an Appointment</span>
                <FooterAsterisk tone={isLight ? "lime" : "charcoal"} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3
                className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                  isLight ? "text-muted-ink" : "text-white/45"
                }`}
              >
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: "/#home", label: "Home" },
                  { href: "/#about", label: "About Us" },
                  { href: "/#services", label: "Services" },
                  { href: "/#reviews", label: "Reviews" },
                  { href: "/#contact", label: "Contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-ink"
                          : "text-white/75 hover:text-lime"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                  isLight ? "text-muted-ink" : "text-white/45"
                }`}
              >
                Visit &amp; Contact
              </h3>
              <ul
                className={`mt-4 space-y-2.5 text-sm leading-relaxed ${
                  isLight ? "text-ink/80" : "text-white/75"
                }`}
              >
                <li>{BRAND.address}</li>
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className={`font-mono text-[13px] tabular-nums transition-colors ${
                      isLight ? "hover:text-ink" : "hover:text-lime"
                    }`}
                  >
                    {BRAND.phone}
                  </a>
                </li>
                <li className="break-all text-xs opacity-80">{BRAND.email}</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3
                className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                  isLight ? "text-muted-ink" : "text-white/45"
                }`}
              >
                Opening Hours
              </h3>
              <ul
                className={`mt-4 space-y-2.5 text-sm ${
                  isLight ? "text-ink/80" : "text-white/75"
                }`}
              >
                <li>
                  <span
                    className={`block text-[11px] ${
                      isLight ? "text-muted-ink" : "text-white/45"
                    }`}
                  >
                    Mon–Fri
                  </span>
                  <span className="font-medium">8:00 AM–6:00 PM</span>
                </li>
                <li>
                  <span
                    className={`block text-[11px] ${
                      isLight ? "text-muted-ink" : "text-white/45"
                    }`}
                  >
                    Saturday
                  </span>
                  <span className="font-medium">9:00 AM–2:00 PM</span>
                </li>
                <li>
                  <span
                    className={`block text-[11px] ${
                      isLight ? "text-muted-ink" : "text-white/45"
                    }`}
                  >
                    Sunday
                  </span>
                  <span className="font-medium">Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Subtle Watermark Wordmark matching Orvessa Footer */}
        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden pb-4 pt-6 sm:mt-14 sm:pt-8"
        >
          <p
            className={`whitespace-nowrap text-center font-sans font-bold uppercase leading-[0.82] tracking-[-0.055em] ${
              isLight ? "text-ink/[0.06]" : "text-white/[0.11]"
            }`}
            style={{ fontSize: "clamp(3.3rem, 13.8vw, 12.2rem)" }}
          >
            VELA DENTAL
          </p>
        </div>

        {/* Bottom Copyright & Demo Links Bar */}
        <div
          className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-white/10 text-white/45"
          }`}
        >
          <p>
            © 2026 {BRAND.name}. Fictional concept demo · {BRAND.license}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/basic"
              className={`transition-colors ${
                isLight ? "hover:text-ink" : "hover:text-lime"
              }`}
            >
              Basic Tier
            </Link>
            <Link
              href="/funnel?view=crm"
              className={`transition-colors ${
                isLight ? "hover:text-ink" : "hover:text-lime"
              }`}
            >
              Dental CRM
            </Link>
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                isLight
                  ? "text-ink hover:text-muted-ink"
                  : "text-white/75 hover:text-lime"
              }`}
            >
              Demo by {hostBrand.label}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
