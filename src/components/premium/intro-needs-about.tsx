"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Calendar,
  MapPin,
  MessageCircle,
  Sparkles,
  Smile,
} from "lucide-react";
import { MEDIA } from "@/lib/vela-data";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

const QUICK_ACTIONS = [
  {
    num: "01",
    title: "Book a Visit",
    description:
      "Choose a convenient time and tell us how we can help your smile.",
    href: "/funnel",
    isLink: true,
    tone: "lime" as const,
    icon: Calendar,
  },
  {
    num: "02",
    title: "Explore Treatments",
    description:
      "Find the right preventive, cosmetic, or restorative care for your goals.",
    href: "#services",
    isLink: false,
    tone: "pearl" as const,
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Ask Our Team",
    description:
      "Have a question about comfort or PPO benefits? Get in touch before visiting.",
    href: "#faq",
    isLink: false,
    tone: "pearl" as const,
    icon: MessageCircle,
  },
  {
    num: "04",
    title: "Find Our Clinic",
    description:
      "View our Austin location, opening hours, parking, and contact details.",
    href: "#contact",
    isLink: false,
    tone: "dark" as const,
    icon: MapPin,
  },
];

export function IntroNeedsAbout() {
  const reducedMotion = useSafeReducedMotion();
  const aboutRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });

  const tallImgY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-12, 16]);

  return (
    <>
      {/* SECTION 1: Here for Your Dental Needs (4 Color-Blocked Action Cards) */}
      <section
        aria-labelledby="needs-heading"
        className="bg-pure py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <h2
              id="needs-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.65rem]"
            >
              Here for Your Dental Needs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              Whether you are visiting for a routine checkup or exploring a
              treatment option, we make it simple to take the next step.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ACTIONS.map((card, index) => {
              const Icon = card.icon;
              const isLime = card.tone === "lime";
              const isDark = card.tone === "dark";

              const cardClasses = `group flex min-h-[210px] flex-col justify-between rounded-[22px] p-6 transition-shadow duration-300 ${
                isLime
                  ? "bg-lime text-charcoal shadow-[0_18px_40px_-24px_rgba(200,222,46,0.75)] hover:shadow-[0_24px_48px_-20px_rgba(200,222,46,0.85)]"
                  : isDark
                    ? "bg-charcoal text-pure shadow-[0_18px_40px_-24px_rgba(15,16,13,0.45)] hover:shadow-[0_24px_48px_-20px_rgba(15,16,13,0.6)]"
                    : "border border-line bg-pearl text-ink hover:border-line-strong hover:bg-pure hover:shadow-[0_18px_40px_-26px_rgba(15,16,13,0.18)]"
              }`;

              const inner = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
                        isLime
                          ? "bg-charcoal text-lime"
                          : isDark
                            ? "bg-lime text-charcoal"
                            : "bg-lime text-charcoal"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span
                      className={`font-mono text-xs font-medium ${
                        isLime
                          ? "text-charcoal/65"
                          : isDark
                            ? "text-white/50"
                            : "text-muted-ink/70"
                      }`}
                    >
                      {card.num}
                    </span>
                  </div>

                  <div className="mt-10">
                    <h3
                      className={`text-lg font-semibold tracking-[-0.02em] ${
                        isDark ? "text-pure" : "text-ink"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-[13px] leading-relaxed ${
                        isLime
                          ? "text-charcoal/80"
                          : isDark
                            ? "text-white/70"
                            : "text-muted-ink"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={card.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                >
                  {card.isLink ? (
                    <Link href={card.href} className={cardClasses}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={card.href} className={cardClasses}>
                      {inner}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Care That Puts You and Your Smile First. (Pearl Bento Band) */}
      <section
        id="about"
        ref={aboutRef}
        aria-labelledby="about-heading"
        className="scroll-mt-20 bg-pure px-3 py-4 sm:px-5 lg:px-6"
      >
        <div className="mx-auto max-w-[1440px] rounded-[32px] bg-pearl px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
          <div className="mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Intro */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                  aria-hidden="true"
                />
                Get to Know Vela
              </span>

              <h2
                id="about-heading"
                className="mt-5 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
              >
                Care That Puts You and Your Smile First.
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                We believe great dental care begins with listening. At Vela
                Dental Studio, we take time to understand your concerns, explain
                your options in plain English, and create a plan that suits your
                needs. Our welcoming environment and thoughtful approach are
                designed to help you feel calm and informed at every stage.
              </p>

              <div className="mt-7">
                <a
                  href="#why-choose"
                  className="group inline-flex items-center gap-3 rounded-full bg-pure py-2 pl-5 pr-2 text-sm font-semibold text-charcoal shadow-sm ring-1 ring-line transition-colors hover:bg-charcoal hover:text-pure hover:ring-charcoal"
                >
                  <span>Learn About Vela</span>
                  <AsteriskBadge
                    tone="charcoal"
                    size="sm"
                    className="transition-all duration-300 group-hover:rotate-90 group-hover:bg-lime group-hover:text-charcoal"
                  />
                </a>
              </div>
            </motion.div>

            {/* Right 3-Tile Asymmetric Bento w/ Subtle Scroll Parallax */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
              <motion.div
                style={reducedMotion ? undefined : { y: tallImgY }}
                className="overflow-hidden rounded-[24px] bg-stone sm:col-span-7 will-change-transform"
              >
                <img
                  src={MEDIA.heroClinic}
                  alt="Modern treatment room at Vela Dental Studio with daylight windows"
                  className="h-[320px] w-full object-cover object-[56%_50%] sm:h-[420px]"
                  loading="lazy"
                />
              </motion.div>

              <motion.div
                style={reducedMotion ? undefined : { y: rightColY }}
                className="flex flex-col gap-4 sm:col-span-5 will-change-transform"
              >
                {/* Electric-Lime Quote Tile */}
                <div className="flex min-h-[208px] flex-1 flex-col justify-between rounded-[24px] bg-lime p-6 text-charcoal">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-lime"
                  >
                    <Smile className="h-5 w-5" />
                  </span>
                  <p className="mt-8 text-lg font-semibold leading-[1.28] tracking-[-0.02em] text-charcoal sm:text-xl">
                    &ldquo;Great dental care begins with listening.&rdquo;
                  </p>
                </div>

                {/* Bright Architectural Waiting Lounge Photo */}
                <div className="overflow-hidden rounded-[24px] bg-stone">
                  <img
                    src={MEDIA.clinicLounge}
                    alt="Warm minimalist waiting lounge inside Vela Dental Studio"
                    className="h-[190px] w-full object-cover object-center sm:h-[196px]"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
