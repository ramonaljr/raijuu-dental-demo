"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { VelaLogo } from "@/components/vela-logo";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";
import { BRAND } from "@/lib/vela-data";

const NAV_LINKS = [
  { id: "home", href: "#home", label: "Home" },
  { id: "about", href: "#about", label: "About Us" },
  { id: "services", href: "#services", label: "Services" },
  { id: "reviews", href: "#reviews", label: "Reviews" },
  { id: "contact", href: "#contact", label: "Contact" },
] as const;

export function PremiumNav() {
  const reducedMotion = useSafeReducedMotion();
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-line bg-pure/95 backdrop-blur-md"
          : "border-b border-transparent bg-pure/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          className="shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
          aria-label="Vela Dental Studio home"
        >
          <VelaLogo tone="dark" compact />
        </a>

        {/* Clean Orvessa 5-Link Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive ? "text-ink" : "text-muted-ink hover:text-ink"
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "nav-active-underline"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-charcoal"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right Jet-Black Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/funnel"
            className="group hidden items-center gap-2.5 rounded-full bg-charcoal py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-pure transition-colors hover:bg-ink/90 sm:inline-flex"
          >
            <span className="whitespace-nowrap">Book an Appointment</span>
            <AsteriskBadge
              tone="lime"
              size="sm"
              className="transition-transform duration-300 group-hover:rotate-90"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="vela-mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-pearl text-ink transition-colors hover:border-line-strong lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle 2px electric-lime scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className={`h-[2px] w-full origin-left bg-lime transition-opacity duration-200 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{ scaleX: reducedMotion ? 0 : smoothProgress }}
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="vela-mobile-menu"
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-b border-line bg-pure lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-pearl text-ink"
                        : "text-muted-ink hover:bg-pearl/70 hover:text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span
                        className="h-2 w-2 rounded-full bg-lime ring-2 ring-charcoal"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-line pt-4">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-pearl px-4 py-3 text-sm font-semibold text-ink"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {BRAND.phone}
                </a>
                <Link
                  href="/funnel"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure"
                >
                  <span>Book an Appointment</span>
                  <AsteriskBadge tone="lime" size="sm" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
