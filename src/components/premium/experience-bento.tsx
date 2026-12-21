"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Clock,
  MessageSquareText,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CLINIC_DOCTORS,
  CLINIC_STATS,
  JOURNEY_STEPS,
  MEDIA,
} from "@/lib/vela-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function ExperienceBento() {
  const reducedMotion = useSafeReducedMotion();
  const railStageRef = useRef<HTMLDivElement | null>(null);
  const railTrackRef = useRef<HTMLDivElement | null>(null);
  const railViewportRef = useRef<HTMLDivElement | null>(null);
  const [maxPanX, setMaxPanX] = useState(0);

  useEffect(() => {
    const track = railTrackRef.current;
    const viewport = railViewportRef.current;
    if (!track || !viewport) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxPanX(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: railStageRef,
    offset: ["start start", "end end"],
  });

  const panX = useTransform(scrollYProgress, [0, 1], [0, -maxPanX]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.16, 1]);

  return (
    <>
      {/* ACT 4: Orvessa Asymmetric Lime Bento + Doctors */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="scroll-mt-20 bg-pure py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-charcoal"
                  aria-hidden="true"
                />
                Why Vela Dental
              </span>
              <h2
                id="experience-heading"
                className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Better Care Begins with a{" "}
                <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                  Better Experience.
                </em>
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-6">
              {CLINIC_STATS.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl font-semibold text-ink sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-muted-ink">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="mt-10 grid gap-4 md:grid-cols-12 lg:gap-5">
            {/* 01 Photo Card w/ Frosted White Caption */}
            <ScrollcraftSpotlightCard
              spotlightColor="rgba(221, 242, 71, 0.2)"
              className="group relative min-h-[340px] rounded-[26px] border border-line bg-charcoal md:col-span-7"
            >
              <img
                src={MEDIA.clinicLounge}
                alt="Calm architectural dental lounge with natural daylight"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/15 to-transparent" />

              <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                <span className="inline-flex w-fit rounded-full bg-pure/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal backdrop-blur-sm">
                  01 · Studio Atmosphere
                </span>

                <div className="max-w-md rounded-[20px] border border-white/60 bg-pure/92 p-5 shadow-lg backdrop-blur-md">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                    Calm Suites, Zero Rush
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">
                    Quiet daylight suites, herbal tea check-in, warm-water
                    cleanings, and noise-canceling headphones built for anxious
                    visitors.
                  </p>
                </div>
              </div>
            </ScrollcraftSpotlightCard>

            {/* 02 Crisp White Transparent Pricing Card */}
            <ScrollcraftSpotlightCard
              spotlightColor="rgba(221, 242, 71, 0.24)"
              className="flex flex-col justify-between rounded-[26px] border border-line bg-pearl p-6 sm:p-7 md:col-span-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
                  02 · Upfront Clarity
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pure text-charcoal shadow-sm">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                  Written PPO Estimates Before Any Care
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                  No billing ambushes. Every visit ends with a line-by-line
                  estimate separating preventive coverage from optional cosmetic
                  upgrades.
                </p>

                <div className="mt-5 flex items-center justify-between rounded-[18px] border border-line bg-pure px-4 py-3 text-xs">
                  <span className="font-medium text-muted-ink">
                    Typical PPO Preventive Exam
                  </span>
                  <span className="rounded-full bg-lime px-2.5 py-0.5 font-mono font-semibold text-charcoal">
                    100% Covered*
                  </span>
                </div>
              </div>
            </ScrollcraftSpotlightCard>

            {/* 03 Crisp White Modern Techniques */}
            <ScrollcraftSpotlightCard
              spotlightColor="rgba(221, 242, 71, 0.22)"
              className="flex flex-col justify-between rounded-[26px] border border-line bg-pure p-6 shadow-sm sm:p-7 md:col-span-4"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
                  03 · Modern Techniques
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pearl text-charcoal">
                  <ScanLine className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-8">
                <p className="font-mono text-4xl font-semibold tracking-[-0.03em] text-ink">
                  100%
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
                  Tray-Free 3D Imaging
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  Digital CBCT guidance and wand intraoral scanning replace
                  messy putty molds with crystal-clear chairside visuals.
                </p>
              </div>
            </ScrollcraftSpotlightCard>

            {/* 04 ICONIC FULL #DDF247 LIME CARD — Prevention First */}
            <ScrollcraftSpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.38)"
              className="flex flex-col justify-between rounded-[26px] border border-lime-hover/40 bg-lime p-6 text-charcoal shadow-[0_24px_54px_-24px_rgba(200,222,46,0.65)] sm:p-7 md:col-span-4"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/75">
                  04 · Prevention First
                </span>
                <AsteriskBadge tone="charcoal" size="md" />
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] text-charcoal sm:text-[1.7rem]">
                  Natural Enamel{" "}
                  <em className="font-serif text-[1.1em] font-normal italic">
                    Always
                  </em>{" "}
                  Comes First.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  We monitor hairline wear early, coach sustainable home care,
                  and never push aggressive drilling or unnecessary crowns.
                </p>
              </div>
            </ScrollcraftSpotlightCard>

            {/* 05 Dark Charcoal Rapid Response Card */}
            <ScrollcraftSpotlightCard
              spotlightColor="rgba(221, 242, 71, 0.16)"
              className="vela-grid-dark flex flex-col justify-between rounded-[26px] border border-white/10 bg-charcoal p-6 text-pure sm:p-7 md:col-span-4"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">
                  05 · Zero Phone Tag
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lime">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-8">
                <p className="font-mono text-4xl font-semibold tracking-[-0.03em] text-lime">
                  29 sec
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-pure">
                  Instant SMS Text-Back
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-inverse">
                  Missed calls trigger an automatic triage text so urgent
                  questions and morning emergency slots get held immediately.
                </p>
              </div>
            </ScrollcraftSpotlightCard>
          </div>

          {/* Meet Your Clinicians Strip */}
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-5">
            {CLINIC_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col gap-4 rounded-[24px] border border-line bg-pearl/70 p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-24 w-24 shrink-0 rounded-[18px] object-cover object-top sm:h-28 sm:w-28"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                      {doc.name}
                    </h3>
                    <span className="rounded-full bg-pure px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-ink">
                      {doc.credentials}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-ink/75">{doc.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {doc.bio}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {doc.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-line bg-pure px-2.5 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT 5: Horizontal Scrollcraft `pan` Patient Journey Rail */}
      <section
        id="journey"
        aria-labelledby="journey-heading"
        className="scroll-mt-20 border-t border-line bg-pearl/60"
      >
        {/* Desktop Pinned Horizontal Rail */}
        {!reducedMotion ? (
          <div
            ref={railStageRef}
            className="relative hidden lg:block lg:h-[230svh]"
          >
            <div className="sticky top-[72px] flex h-[calc(100svh-72px)] flex-col justify-center overflow-hidden py-10">
              <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                    <Sparkles className="h-3.5 w-3.5 text-charcoal" aria-hidden="true" />
                    First Visit Walkthrough
                  </span>
                  <h2
                    id="journey-heading"
                    className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink xl:text-5xl"
                  >
                    Your First Visit,{" "}
                    <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                      Gently Planned
                    </em>
                  </h2>
                </div>

                <div className="w-48 pb-2">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    <span>Step 01</span>
                    <span>Book →</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                    <motion.div
                      className="h-full origin-left rounded-full bg-charcoal"
                      style={{ scaleX: progressScale }}
                    />
                  </div>
                </div>
              </div>

              {/* Horizontal Pan Track */}
              <div
                ref={railViewportRef}
                className="mx-auto mt-10 w-full max-w-7xl overflow-visible px-8"
              >
                <motion.div
                  ref={railTrackRef}
                  data-pan-rail="true"
                  className="flex w-max gap-5 will-change-transform"
                  style={{ x: panX }}
                >
                  {JOURNEY_STEPS.map((step) => (
                    <article
                      key={step.id}
                      className="flex min-h-[370px] w-[390px] shrink-0 flex-col justify-between rounded-[26px] border border-line bg-pure p-7 shadow-[0_22px_50px_-30px_rgba(17,19,18,0.16)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-3xl font-semibold tracking-[-0.04em] text-charcoal">
                            {step.number}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-pearl px-3 py-1 font-mono text-[10px] font-medium text-muted-ink">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {step.duration}
                          </span>
                        </div>

                        <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                          {step.shortLabel}
                        </p>
                        <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-line pt-4">
                        <span className="inline-flex rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-charcoal">
                          {step.comfortHighlight}
                        </span>
                        <ul className="mt-3 space-y-1.5 text-xs text-muted-ink">
                          {step.details.map((detail) => (
                            <li key={detail} className="flex items-center gap-2">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal"
                                aria-hidden="true"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}

                  {/* 5th Dark Charcoal Closing Card */}
                  <article className="vela-grid-dark flex min-h-[370px] w-[420px] shrink-0 flex-col justify-between rounded-[26px] border border-white/10 bg-charcoal p-8 text-pure shadow-[0_28px_64px_-28px_rgba(17,19,18,0.5)]">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
                          05 · Ready When You Are
                        </span>
                        <AsteriskBadge tone="lime" size="sm" />
                      </div>
                      <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-pure">
                        New Patient Exam +{" "}
                        <em className="font-serif text-[1.08em] font-normal italic text-lime">
                          3D Scan
                        </em>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-inverse">
                        Reserve your calm 50-minute baseline visit online, check
                        PPO coverage in under two minutes, and receive instant
                        SMS confirmation.
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3">
                      <ScrollcraftMagnet>
                        <Link
                          href="/funnel?visit=routine-exam"
                          className="group inline-flex items-center gap-3 rounded-full bg-lime py-2.5 pl-6 pr-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                        >
                          <span>Start New Patient Funnel</span>
                          <AsteriskBadge
                            tone="charcoal"
                            size="sm"
                            className="transition-transform duration-300 group-hover:rotate-90"
                          />
                        </Link>
                      </ScrollcraftMagnet>
                      <p className="font-mono text-[10px] text-white/55">
                        $149 self-pay bundle · $0 w/ most PPO preventive plans
                      </p>
                    </div>
                  </article>
                </motion.div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Mobile & Reduced-Motion Grid Fallback */}
        <div
          className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 ${
            reducedMotion ? "block" : "lg:hidden"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
            First Visit Walkthrough
          </span>
          <h2
            id={reducedMotion ? "journey-heading" : "journey-heading-mobile"}
            className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl"
          >
            Your First Visit,{" "}
            <em className="font-serif text-[1.08em] font-normal italic">
              Gently Planned
            </em>
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {JOURNEY_STEPS.map((step) => (
              <article
                key={step.id}
                className="flex flex-col justify-between rounded-[24px] border border-line bg-pure p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-semibold text-charcoal">
                      {step.number}
                    </span>
                    <span className="rounded-full bg-pearl px-2.5 py-1 font-mono text-[10px] text-muted-ink">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {step.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex w-fit rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-charcoal">
                  {step.comfortHighlight}
                </span>
              </article>
            ))}

            <article className="vela-grid-dark flex flex-col justify-between rounded-[24px] border border-white/10 bg-charcoal p-6 text-pure sm:col-span-2">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-lime">
                  05 · Ready When You Are
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">
                  New Patient Exam + 3D Scan
                </h3>
                <p className="mt-2 max-w-xl text-sm text-muted-inverse">
                  Reserve your 50-minute calm visit and verify PPO coverage
                  online before stepping in.
                </p>
              </div>
              <Link
                href="/funnel?visit=routine-exam"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-charcoal"
              >
                Book Exam &amp; Scan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
