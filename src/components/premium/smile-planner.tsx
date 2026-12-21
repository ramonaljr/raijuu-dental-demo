"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  Check,
  ChevronDown,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  SMILE_CASES,
  SMILE_STORY_CARDS,
  estimateDentalPlan,
  type SmileCase,
  type SmileStoryCard,
} from "@/lib/vela-data";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

function AnimatedDollar({
  value,
  reducedMotion,
  className = "",
}: {
  value: number;
  reducedMotion: boolean;
  className?: string;
}) {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 160, damping: 24, mass: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    mv.set(value);
  }, [value, mv, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    return spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring, reducedMotion]);

  return (
    <span className={`tabular-nums ${className}`}>
      ${display.toLocaleString("en-US")}
    </span>
  );
}

export function SmilePlanner() {
  const reducedMotion = useSafeReducedMotion();
  const [activeStoryId, setActiveStoryId] = useState<
    SmileStoryCard["id"] | null
  >(null);
  const [showCalculator, setShowCalculator] = useState(false);

  // Calculator state
  const [selectedCaseId, setSelectedCaseId] =
    useState<SmileCase["id"]>("aligners");
  const [hasPPO, setHasPPO] = useState(true);
  const [financing12Mo, setFinancing12Mo] = useState(true);

  const activeStory =
    SMILE_STORY_CARDS.find((card) => card.id === activeStoryId) ?? null;

  const selectedCase =
    SMILE_CASES.find((item) => item.id === selectedCaseId) ?? SMILE_CASES[0];

  const estimate = estimateDentalPlan(selectedCase, hasPPO, financing12Mo);

  const funnelHref = `/funnel?visit=${encodeURIComponent(
    selectedCase.funnelVisitValue
  )}&insurance=${hasPPO ? "delta-ppo" : "self-pay"}`;

  function handleSelectStory(card: SmileStoryCard) {
    setActiveStoryId((prev) => (prev === card.id ? null : card.id));
    setSelectedCaseId(card.id);
  }

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="scroll-mt-20 bg-pure px-3 py-4 sm:px-5 lg:px-6"
    >
      <div className="mx-auto max-w-[1440px] rounded-[32px] bg-pearl px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1260px]">
          {/* Centered Orvessa Header */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
              <span
                className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                aria-hidden="true"
              />
              Smile Stories
            </span>
            <h2
              id="stories-heading"
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
            >
              Every Smile Has Its Own Story.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              Explore examples of our clinical care pathways. Tap any story to
              view its timeline and summary — every treatment plan is individual
              and results vary from person to person.
            </p>
          </motion.div>

          {/* Authentic 4-Column Vertical Portrait Smile Stories Gallery */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SMILE_STORY_CARDS.map((card, index) => {
              const isSelected = activeStoryId === card.id;
              return (
                <motion.button
                  key={card.id}
                  layout={!reducedMotion}
                  type="button"
                  onClick={() => handleSelectStory(card)}
                  aria-expanded={isSelected}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  className={`group relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-stone text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal ${
                    isSelected
                      ? "ring-2 ring-charcoal ring-offset-2 ring-offset-pearl"
                      : ""
                  }`}
                >
                  <img
                    src={card.image}
                    alt={`${card.title} — Vela Dental Studio care pathway`}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${card.imagePosition}`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />

                  {/* Glass Caption Pill at bottom */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-[14px] border border-white/65 bg-pure/90 px-3.5 py-2.5 backdrop-blur-md transition-colors group-hover:bg-pure">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-ink sm:text-[13px]">
                        {card.caption}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] ${
                          isSelected
                            ? "bg-lime text-charcoal"
                            : "bg-pearl text-muted-ink"
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Inline Clinical Case Summary + Timeline Card (Spring layout reveal) */}
          <AnimatePresence initial={false}>
            {activeStory ? (
              <motion.div
                key={activeStory.id}
                layout={!reducedMotion}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 12, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, y: -8, scale: 0.98 }
                }
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                className="mt-6 rounded-[24px] border border-line bg-pure p-6 shadow-[0_20px_50px_-28px_rgba(15,16,13,0.18)] sm:p-7"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        <CalendarClock className="h-3 w-3" aria-hidden="true" />
                        {activeStory.timeline} · {activeStory.visits}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Clinical Summary
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                      {activeStory.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                      {activeStory.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeStory.outcomes.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pearl px-3 py-1 text-xs font-medium text-ink"
                        >
                          <Check className="h-3 w-3 text-charcoal" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <Link
                      href={`/funnel?visit=${encodeURIComponent(activeStory.funnelVisitValue)}`}
                      className="group inline-flex items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure transition-colors hover:bg-ink/90"
                    >
                      <span>Plan {activeStory.title}</span>
                      <AsteriskBadge
                        tone="lime"
                        size="sm"
                        className="transition-transform duration-300 group-hover:rotate-90"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveStoryId(null)}
                      aria-label="Close clinical summary"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-pearl text-ink transition-colors hover:border-charcoal"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Centered Dual Actions: Discuss Your Smile Goals * + Estimate PPO Toggle */}
          <div className="mt-9 flex flex-col items-center gap-3">
            <Link
              href="/funnel"
              className="group inline-flex items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure shadow-sm transition-colors hover:bg-ink/90"
            >
              <span>Discuss Your Smile Goals</span>
              <AsteriskBadge
                tone="lime"
                size="sm"
                className="transition-transform duration-300 group-hover:rotate-90"
              />
            </Link>

            <button
              type="button"
              onClick={() => setShowCalculator((prev) => !prev)}
              aria-expanded={showCalculator}
              aria-controls="ppo-plan-calculator"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-pure px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-charcoal"
            >
              <Calculator className="h-3.5 w-3.5 text-charcoal" aria-hidden="true" />
              <span>Estimate PPO &amp; 0% APR Plan</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-muted-ink transition-transform duration-200 ${
                  showCalculator ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Expandable PPO Insurance & 12-Month 0% APR Calculator (Zero CSS-Filter Slider) */}
          <AnimatePresence initial={false}>
            {showCalculator ? (
              <motion.div
                id="ppo-plan-calculator"
                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-8 rounded-[26px] border border-line bg-pure p-6 shadow-[0_24px_60px_-32px_rgba(15,16,13,0.16)] sm:p-8">
                  <div className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                        Transparent Payment Estimator
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                        {selectedCase.title}
                      </h3>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Choose a treatment to estimate"
                      className="flex flex-wrap gap-1.5 rounded-full border border-line bg-pearl p-1"
                    >
                      {SMILE_CASES.map((item) => {
                        const active = item.id === selectedCaseId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSelectedCaseId(item.id)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "bg-charcoal text-lime"
                                : "text-muted-ink hover:text-ink"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
                    {/* Toggles */}
                    <div className="space-y-3 lg:col-span-7">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={hasPPO}
                        onClick={() => setHasPPO((prev) => !prev)}
                        className={`flex w-full items-center justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors ${
                          hasPPO
                            ? "border-charcoal bg-pearl/80"
                            : "border-line bg-pure hover:bg-pearl/50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                              hasPPO
                                ? "bg-lime text-charcoal"
                                : "bg-stone text-muted-ink"
                            }`}
                          >
                            <ShieldCheck className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-ink">
                              PPO Dental Insurance
                            </p>
                            <p className="text-xs text-muted-ink">
                              {selectedCase.typicalCoveragePct > 0
                                ? `Est. ${selectedCase.typicalCoveragePct}% benefit up to $${selectedCase.maxAnnualBenefit.toLocaleString()}`
                                : "Cosmetic elective — typically not PPO covered"}
                            </p>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            hasPPO ? "bg-charcoal" : "bg-line-strong"
                          }`}
                        >
                          <span
                            className={`inline-block h-4.5 w-4.5 rounded-full shadow-sm transition-transform ${
                              hasPPO
                                ? "translate-x-5.5 bg-lime"
                                : "translate-x-1 bg-pure"
                            }`}
                          />
                        </span>
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={financing12Mo}
                        onClick={() => setFinancing12Mo((prev) => !prev)}
                        className={`flex w-full items-center justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors ${
                          financing12Mo
                            ? "border-charcoal bg-pearl/80"
                            : "border-line bg-pure hover:bg-pearl/50"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            12-Month 0% APR Plan
                          </p>
                          <p className="text-xs text-muted-ink">
                            Split remaining balance into equal monthly payments
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            financing12Mo ? "bg-charcoal" : "bg-line-strong"
                          }`}
                        >
                          <span
                            className={`inline-block h-4.5 w-4.5 rounded-full shadow-sm transition-transform ${
                              financing12Mo
                                ? "translate-x-5.5 bg-lime"
                                : "translate-x-1 bg-pure"
                            }`}
                          />
                        </span>
                      </button>

                      <p className="pt-1 text-xs leading-relaxed text-muted-ink">
                        Illustrative concept estimate ({selectedCase.timeline} ·{" "}
                        {selectedCase.sessions}). Exact PPO coverage is verified
                        in writing before any treatment begins.
                      </p>
                    </div>

                    {/* Dark Live Estimate Box */}
                    <div className="rounded-[22px] bg-charcoal p-5 text-pure sm:p-6 lg:col-span-5">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                            {financing12Mo
                              ? "Est. Monthly Payment"
                              : "Est. Patient Total"}
                          </p>
                          <div className="mt-1 flex items-baseline gap-1.5">
                            <AnimatedDollar
                              value={estimate.monthlyPayment}
                              reducedMotion={reducedMotion}
                              className="text-4xl font-semibold tracking-[-0.03em] text-lime"
                            />
                            {financing12Mo ? (
                              <span className="font-mono text-xs text-white/65">
                                / mo
                              </span>
                            ) : null}
                          </div>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-pure">
                          {estimate.aprLabel}
                        </span>
                      </div>

                      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/12 pt-4 text-xs">
                        <div>
                          <dt className="text-white/55">Base Fee</dt>
                          <dd className="mt-1 font-mono font-semibold text-pure">
                            <AnimatedDollar
                              value={estimate.baseCost}
                              reducedMotion={reducedMotion}
                            />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-white/55">PPO Savings</dt>
                          <dd className="mt-1 font-mono font-semibold text-lime">
                            −
                            <AnimatedDollar
                              value={estimate.estimatedInsuranceSavings}
                              reducedMotion={reducedMotion}
                            />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-white/55">Balance</dt>
                          <dd className="mt-1 font-mono font-semibold text-pure">
                            <AnimatedDollar
                              value={estimate.outOfPocketTotal}
                              reducedMotion={reducedMotion}
                            />
                          </dd>
                        </div>
                      </dl>

                      <Link
                        href={funnelHref}
                        className="group mt-5 flex w-full items-center justify-between gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          Verify PPO &amp; Book
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                        <AsteriskBadge
                          tone="charcoal"
                          size="sm"
                          className="transition-transform duration-300 group-hover:rotate-90"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
