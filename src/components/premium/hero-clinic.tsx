"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, Clock, MapPin, Phone } from "lucide-react";
import { BRAND, MEDIA } from "@/lib/vela-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function HeroClinic() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.09]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={sectionRef}
      aria-label="Vela Dental Studio introduction"
      className="bg-pure px-3 pb-16 pt-2 sm:px-5 sm:pb-24 sm:pt-3 lg:px-6"
    >
      <div className="relative mx-auto flex min-h-[600px] max-w-[1440px] flex-col justify-between overflow-hidden rounded-[28px] bg-charcoal p-5 pb-20 sm:p-8 sm:pb-24 lg:min-h-[calc(100svh-166px)] lg:max-h-[760px] lg:p-11 lg:pb-24">
        {/* Scroll-linked multi-plane hero photography */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-0 will-change-transform"
          style={
            reducedMotion
              ? undefined
              : {
                  y: mediaY,
                  scale: mediaScale,
                }
          }
        >
          <img
            src={MEDIA.heroClinic}
            alt="Sunlit modern dental studio suite with smiling patient and gentle dentist"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          {/* Balanced architectural scrims for crisp headline + card legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/88 via-charcoal/38 to-charcoal/24" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/74 via-charcoal/28 to-transparent" />
        </motion.div>

        {/* Top Row: Eyebrow + Availability Pills */}
        <motion.div
          style={reducedMotion ? undefined : { y: badgeY }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal/45 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-pure backdrop-blur-md sm:text-[11px]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-lime"
              aria-hidden="true"
            />
            Your Partner in Every Smile
          </span>

          <span className="inline-flex items-center gap-2 rounded-full bg-pure px-3.5 py-1.5 text-xs font-semibold text-charcoal shadow-sm">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Accepting new patients
          </span>
        </motion.div>

        {/* Bottom Row: Display Headline + Dual Pills + Frosted Dark Clinic Card */}
        <div className="relative z-10 mt-14 grid items-end gap-6 lg:mt-auto lg:grid-cols-12 lg:gap-8">
          {/* Bottom-Left Headline & CTAs */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl text-[2.35rem] font-semibold leading-[1.03] tracking-[-0.035em] text-pure sm:text-[3.4rem] lg:text-[4.15rem] xl:text-[4.65rem]"
            >
              Dental Care for a Healthier, More{" "}
              <em className="font-serif text-[1.09em] font-normal italic tracking-[-0.015em] text-lime">
                Confident Smile.
              </em>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-white/82 sm:text-base"
            >
              Modern preventive, cosmetic, and restorative dentistry in{" "}
              {BRAND.city} — tray-free 3D scans, calm private suites, and
              upfront PPO estimates before care begins.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <ScrollcraftMagnet>
                <Link
                  href="/funnel"
                  className="group inline-flex items-center gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-sm font-semibold text-charcoal shadow-[0_14px_34px_-12px_rgba(221,242,71,0.65)] transition-colors hover:bg-lime-hover"
                >
                  <span>Book an Appointment</span>
                  <AsteriskBadge
                    tone="charcoal"
                    size="sm"
                    className="transition-transform duration-300 group-hover:rotate-90"
                  />
                </Link>
              </ScrollcraftMagnet>

              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full bg-pure py-2 pl-5 pr-2 text-sm font-semibold text-charcoal shadow-sm transition-colors hover:bg-pearl"
              >
                <span>Explore Our Services</span>
                <AsteriskBadge
                  tone="lime"
                  size="sm"
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </a>
            </motion.div>
          </div>

          {/* Bottom-Right Frosted Dark Glass Clinic Card */}
          <motion.aside
            aria-label="Clinic details"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-[22px] border border-white/15 bg-charcoal/72 p-5 text-pure shadow-[0_24px_56px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-6 lg:col-span-5 xl:col-span-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Austin Studio
                  </p>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-pure">
                    {BRAND.address}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-lime/35 bg-lime/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-lime">
                {BRAND.rating}★
              </span>
            </div>

            <ul className="mt-4 space-y-2 border-y border-white/12 py-4">
              {BRAND.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-white/90"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                  >
                    <Check className="h-3 w-3 stroke-[2.8]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                {BRAND.hours}
              </span>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono font-medium text-pure transition-colors hover:text-lime"
              >
                <Phone className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                {BRAND.phone}
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
