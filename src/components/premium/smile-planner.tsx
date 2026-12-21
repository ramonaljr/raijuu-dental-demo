"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SMILE_CASES,
  estimateDentalPlan,
  type SmileCase,
} from "@/lib/vela-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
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
  const [selectedId, setSelectedId] = useState<SmileCase["id"]>("aligners");
  const [split, setSplit] = useState(52);
  const [hasPPO, setHasPPO] = useState(true);
  const [financing12Mo, setFinancing12Mo] = useState(true);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const selectedCase =
    SMILE_CASES.find((item) => item.id === selectedId) ?? SMILE_CASES[0];

  const estimate = estimateDentalPlan(selectedCase, hasPPO, financing12Mo);

  const funnelHref = `/funnel?visit=${encodeURIComponent(
    selectedCase.funnelVisitValue
  )}&insurance=${hasPPO ? "delta-ppo" : "self-pay"}`;

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(pct * 10) / 10)));
  }

  return (
    <section
      id="smile-planner"
      aria-labelledby="smile-planner-heading"
      className="vela-dots-light scroll-mt-20 border-y border-line bg-pearl/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Treatment Selector */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
              <Sparkles className="h-3.5 w-3.5 text-charcoal" aria-hidden="true" />
              Interactive Smile &amp; PPO Planner
            </span>
            <h2
              id="smile-planner-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
            >
              Every Smile Has Its Own{" "}
              <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                Story.
              </em>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-ink sm:text-base">
              Drag the preview divider to compare an illustrative treatment
              finish, then toggle PPO dental benefits and 0% APR financing to
              estimate your plan upfront.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a smile treatment"
            className="flex flex-wrap gap-1.5 self-start rounded-full border border-line bg-pure p-1.5 shadow-sm lg:self-end"
          >
            {SMILE_CASES.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedId(item.id);
                    setSplit(52);
                  }}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 ${
                    active ? "text-pure" : "text-muted-ink hover:text-ink"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "smile-case-tab"}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-charcoal"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Interactive Split Stage */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Before / After Draggable Comparison Slider */}
          <div className="flex flex-col rounded-[28px] border border-line bg-pure p-3.5 shadow-[0_24px_60px_-32px_rgba(17,19,18,0.16)] sm:p-4 lg:col-span-7">
            <div
              ref={stageRef}
              className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-[22px] bg-charcoal sm:aspect-[16/10]"
              onPointerDown={(event) => {
                draggingRef.current = true;
                event.currentTarget.setPointerCapture(event.pointerId);
                updateFromClientX(event.clientX);
              }}
              onPointerMove={(event) => {
                if (!draggingRef.current) return;
                updateFromClientX(event.clientX);
              }}
              onPointerUp={(event) => {
                draggingRef.current = false;
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
            >
              {/* Base AFTER Layer */}
              <img
                src={selectedCase.image}
                alt={`${selectedCase.title} — ${selectedCase.afterLabel}`}
                draggable={false}
                className="h-full w-full object-cover object-center transition-[filter] duration-300"
                style={{ filter: selectedCase.afterFilter }}
              />

              {/* Clipped BEFORE Layer */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <img
                  src={selectedCase.image}
                  alt={`${selectedCase.title} — ${selectedCase.beforeLabel}`}
                  draggable={false}
                  className="h-full w-full object-cover object-center transition-[filter] duration-300"
                  style={{ filter: selectedCase.beforeFilter }}
                />
              </div>

              {/* Subtle Top & Bottom Gradient Labels */}
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-charcoal/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pure backdrop-blur-sm">
                  Before · {selectedCase.beforeLabel}
                </span>
                <span className="rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-charcoal shadow-sm">
                  After · {selectedCase.afterLabel}
                </span>
              </div>

              {/* Vertical Divider Line + Lime Drag Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-pure/95 shadow-[0_0_16px_rgba(17,19,18,0.45)]"
                style={{ left: `${split}%`, transform: "translateX(-50%)" }}
              >
                <button
                  type="button"
                  role="slider"
                  aria-label="Compare before and after smile preview"
                  aria-valuemin={8}
                  aria-valuemax={92}
                  aria-valuenow={Math.round(split)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      setSplit((s) => Math.max(8, Math.round(s - 5)));
                    } else if (event.key === "ArrowRight") {
                      event.preventDefault();
                      setSplit((s) => Math.min(92, Math.round(s + 5)));
                    }
                  }}
                  className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-[3px] border-pure bg-lime text-charcoal shadow-[0_10px_28px_rgba(17,19,18,0.4)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                >
                  <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Accessible Scrubber + Callouts */}
            <div className="mt-4 flex flex-col gap-4 px-1 pb-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                  Before
                </span>
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={Math.round(split)}
                  onChange={(event) => setSplit(Number(event.target.value))}
                  aria-label="Smile comparison position"
                  className="vela-slider flex-1"
                />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  After
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedCase.clinicalCallouts.map((callout) => (
                  <span
                    key={callout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pearl px-3 py-1 text-xs font-medium text-ink"
                  >
                    <Check className="h-3 w-3 text-charcoal" aria-hidden="true" />
                    {callout}
                  </span>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-muted-ink">
                {selectedCase.outcomeNotes}
              </p>
            </div>
          </div>

          {/* Right: PPO Insurance & 0% APR Payment Estimator Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-line bg-pure p-6 shadow-[0_24px_60px_-32px_rgba(17,19,18,0.16)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                    Transparent Estimate
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-ink">
                    {selectedCase.title}
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lime-soft px-3 py-1 font-mono text-[10px] font-semibold text-charcoal">
                  <CalendarClock className="h-3 w-3" aria-hidden="true" />
                  {selectedCase.timeline}
                </span>
              </div>

              <p className="mt-2 text-sm text-muted-ink">
                {selectedCase.subtitle} · {selectedCase.sessions}
              </p>

              {/* Toggle Controls */}
              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={hasPPO}
                  onClick={() => setHasPPO((prev) => !prev)}
                  className={`flex w-full items-center justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors ${
                    hasPPO
                      ? "border-charcoal bg-pearl"
                      : "border-line bg-pure hover:bg-pearl/60"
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
                      className={`inline-block h-4.5 w-4.5 rounded-full bg-pure shadow-sm transition-transform ${
                        hasPPO ? "translate-x-5.5 bg-lime" : "translate-x-1"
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
                      ? "border-charcoal bg-pearl"
                      : "border-line bg-pure hover:bg-pearl/60"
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
                      className={`inline-block h-4.5 w-4.5 rounded-full bg-pure shadow-sm transition-transform ${
                        financing12Mo
                          ? "translate-x-5.5 bg-lime"
                          : "translate-x-1"
                      }`}
                    />
                  </span>
                </button>
              </div>

              {/* Hero Live Estimate Box */}
              <div className="mt-6 rounded-[22px] bg-charcoal p-5 text-pure">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                      {financing12Mo ? "Est. Monthly Payment" : "Est. Patient Total"}
                    </p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <AnimatedDollar
                        value={estimate.monthlyPayment}
                        reducedMotion={reducedMotion}
                        className="text-4xl font-semibold tracking-[-0.03em] text-lime sm:text-[2.6rem]"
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
                    <dt className="text-white/55">Est. Balance</dt>
                    <dd className="mt-1 font-mono font-semibold text-pure">
                      <AnimatedDollar
                        value={estimate.outOfPocketTotal}
                        reducedMotion={reducedMotion}
                      />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Magnetic Handoff CTA */}
            <div className="mt-6 flex flex-col gap-2.5">
              <ScrollcraftMagnet className="w-full">
                <Link
                  href={funnelHref}
                  className="group flex w-full items-center justify-between gap-3 rounded-full bg-lime py-2.5 pl-6 pr-2.5 text-sm font-semibold text-charcoal shadow-[0_14px_30px_-14px_rgba(221,242,71,0.75)] transition-colors hover:bg-lime-hover"
                >
                  <span className="inline-flex items-center gap-2">
                    Check Insurance &amp; Book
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
              </ScrollcraftMagnet>
              <p className="text-center font-mono text-[10px] tracking-[0.06em] text-muted-ink">
                Illustrative concept estimates · exact PPO breakdown confirmed in clinic
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
