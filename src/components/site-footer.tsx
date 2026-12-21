"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { VelaLogo } from "@/components/vela-logo";
import { BRAND } from "@/lib/vela-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      className={`pb-28 pt-16 sm:pt-20 ${
        isLight
          ? "border-t border-line bg-pearl text-ink"
          : "border-t border-white/10 bg-charcoal text-pure"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brand + Smile Care Newsletter */}
          <div className="lg:col-span-5">
            <VelaLogo tone={isLight ? "dark" : "light"} showSubtitle />
            <p
              className={`mt-5 max-w-sm text-sm leading-relaxed ${
                isLight ? "text-muted-ink" : "text-muted-inverse"
              }`}
            >
              Calm dental tips, seasonal whitening openings, and reminders to
              maximize your annual PPO benefits before December resets.
            </p>

            {subscribed ? (
              <div
                className={`mt-5 flex max-w-sm items-center gap-2.5 rounded-full border px-4 py-3 text-xs font-medium ${
                  isLight
                    ? "border-ink/15 bg-pure text-ink"
                    : "border-lime/40 bg-white/5 text-lime"
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Subscribed in demo mode — no real emails sent.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="vela-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="vela-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`min-w-0 flex-1 rounded-full border px-4 py-3 text-sm outline-none transition-colors ${
                    isLight
                      ? "border-line bg-pure text-ink placeholder:text-muted-ink/60 focus:border-ink"
                      : "border-white/15 bg-charcoal-elevated text-pure placeholder:text-muted-inverse/60 focus:border-lime"
                  }`}
                />
                <button
                  type="submit"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                    isLight
                      ? "bg-charcoal text-pure hover:bg-ink/85"
                      : "bg-lime text-charcoal hover:bg-lime-hover"
                  }`}
                >
                  Join list
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}

            <p
              className={`mt-3 font-mono text-[11px] tracking-[0.06em] ${
                isLight ? "text-muted-ink/80" : "text-white/45"
              }`}
            >
              {BRAND.address}
            </p>
          </div>

          {/* Right: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h3
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-lime/90"
                }`}
              >
                Studio
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { href: "/#services", label: "Services" },
                  { href: "/#smile-planner", label: "Smile Planner" },
                  { href: "/#experience", label: "The Experience" },
                  { href: "/#journey", label: "First Visit" },
                  { href: "/#reviews", label: "Patient Stories" },
                  { href: "/#faq", label: "FAQ" },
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
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-lime/90"
                }`}
              >
                Demo Tiers
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/basic"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-ink"
                        : "text-white/75 hover:text-lime"
                    }`}
                  >
                    Basic Studio Site
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-ink"
                        : "text-white/75 hover:text-lime"
                    }`}
                  >
                    Premium Showcase
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funnel"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-ink"
                        : "text-white/75 hover:text-lime"
                    }`}
                  >
                    Funnel + Dental CRM
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-lime/90"
                }`}
              >
                Hours (Demo)
              </h3>
              <ul
                className={`mt-4 space-y-3 text-sm ${
                  isLight ? "text-ink/80" : "text-white/75"
                }`}
              >
                <li className="font-mono text-[13px] tabular-nums">
                  {BRAND.phone}
                </li>
                <li className="break-all">{BRAND.email}</li>
                <li className={isLight ? "text-muted-ink" : "text-white/55"}>
                  {BRAND.hours}
                </li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold underline underline-offset-4 transition-colors ${
                      isLight
                        ? "text-ink hover:text-muted-ink"
                        : "text-lime hover:text-pure"
                    }`}
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-white/10 text-white/50"
          }`}
        >
          <p>
            Fictional studio &amp; illustrative PPO figures · {BRAND.license}
          </p>
          <p>
            Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                isLight
                  ? "text-ink hover:text-muted-ink"
                  : "text-white/85 hover:text-lime"
              }`}
            >
              {hostBrand.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
