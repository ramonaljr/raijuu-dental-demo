"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, Clock, Phone, Smile } from "lucide-react";
import { BRAND, MEDIA, ORVESSA_MARQUEE_ITEMS } from "@/lib/vela-data";
import { HeadlineReveal } from "@/components/premium/headline-reveal";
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

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -14]);

  const marqueeLoop = [
    ...ORVESSA_MARQUEE_ITEMS,
    ...ORVESSA_MARQUEE_ITEMS,
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Vela Dental Studio introduction"
      className="scroll-mt-20 bg-pure pt-1 sm:pt-2"
    >
      {/* Inset Rounded Full-Bleed Clinic Hero */}
      <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6">
        <div className="relative flex min-h-[590px] flex-col justify-between overflow-hidden rounded-[28px] bg-charcoal p-5 sm:p-8 lg:min-h-[calc(100svh-146px)] lg:max-h-[760px] lg:p-11">
          {/* Scroll-linked clinic suite photography */}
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
              alt="Sunlit modern dental studio suite at Vela Dental Studio in Austin"
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
            />
            {/* Balanced dark scrims for crisp headline & card legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f100d]/88 via-[#0f100d]/42 to-[#0f100d]/28" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f100d]/78 via-[#0f100d]/32 to-transparent" />
          </motion.div>

          {/* Top Bar: Eyebrow + Accepting New Patients */}
          <motion.div
            style={reducedMotion ? undefined : { y: badgeY }}
            className="relative z-10 flex flex-wrap items-center justify-between gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal/45 px-3.5 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-pure backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full bg-lime"
                aria-hidden="true"
              />
              Your Partner in Every Smile
            </span>

            <span className="inline-flex items-center gap-2 rounded-full bg-pure/95 px-3.5 py-1.5 text-xs font-semibold text-charcoal shadow-sm">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Accepting new patients
            </span>
          </motion.div>

          {/* Bottom Content Row: Headline + Dual Pills + Frosted Dark Clinic Card */}
          <div className="relative z-10 mt-14 grid items-end gap-6 lg:mt-auto lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7 xl:col-span-8">
              <h1 className="max-w-4xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.045em] text-pure sm:text-[3.6rem] lg:text-[4.5rem] xl:text-[5.1rem]">
                <HeadlineReveal
                  text="Dental Care for a Healthier, More"
                  y={6}
                  blur={5}
                  stagger={0.035}
                  duration={0.5}
                />{" "}
                <em className="font-serif text-[1.1em] font-normal italic tracking-[-0.015em] text-lime">
                  <HeadlineReveal
                    text="Confident Smile."
                    y={6}
                    blur={5}
                    stagger={0.035}
                    duration={0.5}
                    delay={0.2}
                  />
                </em>
              </h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base"
              >
                At Vela Dental Studio, we combine modern dentistry with a
                gentle, personal approach in Austin, TX.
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
                    tone="charcoal"
                    size="sm"
                    className="transition-transform duration-300 group-hover:rotate-90"
                  />
                </a>
              </motion.div>
            </div>

            {/* Bottom-Right Frosted Dark Clinic Card */}
            <motion.aside
              aria-label="Clinic details"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[22px] border border-white/15 bg-charcoal/70 p-5 text-pure shadow-[0_24px_56px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-6 lg:col-span-5 xl:col-span-4"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                >
                  <Smile className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-pure">
                    {BRAND.name}
                  </p>
                  <p className="text-xs text-white/65">Austin, TX</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 border-y border-white/12 py-4">
                {BRAND.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-white/92"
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

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                  {BRAND.hours}
                </span>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-1 font-mono font-medium text-pure transition-colors hover:text-lime"
                >
                  <Phone className="h-3 w-3 text-lime" aria-hidden="true" />
                  {BRAND.phone}
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>

      {/* Seamless Electric-Lime Kinetic Marquee Ribbon */}
      <div
        aria-label="Dental services marquee"
        className="vela-marquee-wrap mt-4 w-full overflow-hidden border-y border-lime-hover/40 bg-lime py-3.5 text-charcoal"
      >
        <div className="vela-marquee-track items-center">
          {marqueeLoop.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 px-4 text-sm font-semibold tracking-[-0.01em] whitespace-nowrap sm:text-[15px]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-charcoal/25 text-charcoal"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-2.5 w-2.5"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="4" x2="12" y2="20" />
                  <line x1="5.07" y1="8" x2="18.93" y2="16" />
                  <line x1="18.93" y1="8" x2="5.07" y2="16" />
                </svg>
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
