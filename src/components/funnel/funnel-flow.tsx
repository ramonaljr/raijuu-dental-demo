"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  CHAIR_SLOTS,
  FUNNEL_CONCERN_OPTIONS,
  FUNNEL_INSURANCE_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  FUNNEL_VISIT_OPTIONS,
  buildSmsPreview,
  buildWebhookPayload,
  scoreDentalLead,
  type CrmLead,
} from "@/lib/vela-data";
import { AutomationTrace } from "@/components/funnel/automation-trace";

interface FunnelFlowProps {
  initialVisit?: string;
  initialInsurance?: string;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slotLabel: string) => void;
  onInspectCrm: (leadId?: string) => void;
}

const STEPS = [
  { number: "01", label: "Visit Type" },
  { number: "02", label: "Insurance" },
  { number: "03", label: "Comfort" },
  { number: "04", label: "Contact" },
] as const;

export function FunnelFlow({
  initialVisit,
  initialInsurance,
  onLeadSubmitted,
  onSlotBooked,
  onInspectCrm,
}: FunnelFlowProps) {
  const [mounted, setMounted] = useState(false);
  const rawReduced = useReducedMotion();
  const reduced = mounted && Boolean(rawReduced);

  useEffect(() => {
    setMounted(true);
  }, []);

  const validVisit = useMemo(
    () =>
      FUNNEL_VISIT_OPTIONS.some((o) => o.value === initialVisit)
        ? (initialVisit as string)
        : "routine-exam",
    [initialVisit]
  );

  const validInsurance = useMemo(
    () =>
      FUNNEL_INSURANCE_OPTIONS.some((o) => o.value === initialInsurance)
        ? (initialInsurance as string)
        : "delta-ppo",
    [initialInsurance]
  );

  const [step, setStep] = useState(0);
  const [visitType, setVisitType] = useState(validVisit);
  const [insurance, setInsurance] = useState(validInsurance);
  const [concern, setConcern] = useState<string>("routine-refresh");
  const [timeline, setTimeline] = useState<string>("asap");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [payloadTimestamp, setPayloadTimestamp] = useState<string>(
    "2026-12-21T16:30:00.000Z"
  );

  useEffect(() => {
    if (initialVisit && FUNNEL_VISIT_OPTIONS.some((o) => o.value === initialVisit)) {
      setVisitType(initialVisit);
    }
  }, [initialVisit]);

  useEffect(() => {
    if (
      initialInsurance &&
      FUNNEL_INSURANCE_OPTIONS.some((o) => o.value === initialInsurance)
    ) {
      setInsurance(initialInsurance);
    }
  }, [initialInsurance]);

  const liveScore = useMemo(
    () =>
      scoreDentalLead({
        visitType,
        insurance,
        concern,
        timeline,
      }),
    [visitType, insurance, concern, timeline]
  );

  const selectedSlot = CHAIR_SLOTS.find((s) => s.id === selectedSlotId);
  const selectedSlotLabel = selectedSlot
    ? `${selectedSlot.date} · ${selectedSlot.time} (${selectedSlot.provider})`
    : undefined;

  const smsPreview = useMemo(
    () => buildSmsPreview(firstName || "Claire", liveScore, selectedSlotLabel),
    [firstName, liveScore, selectedSlotLabel]
  );

  const webhookPayload = useMemo(() => {
    const base = buildWebhookPayload({
      firstName: firstName || "Claire",
      lastName: lastName || "Alvarez",
      email: email || "claire.alvarez@example.com",
      phone: phone || "(512) 555-0188",
      visitType,
      insurance,
      concern,
      timeline,
      slotLabel: selectedSlotLabel,
      score: liveScore,
    });
    return {
      ...base,
      timestamp: payloadTimestamp,
    };
  }, [
    firstName,
    lastName,
    email,
    phone,
    visitType,
    insurance,
    concern,
    timeline,
    selectedSlotLabel,
    liveScore,
    payloadTimestamp,
  ]);

  function handlePrefillSample() {
    setFirstName("Claire");
    setLastName("Alvarez");
    setEmail("claire.alvarez@example.com");
    setPhone("(512) 555-0188");
    setFormError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!firstName.trim() || !email.trim().includes("@") || !phone.trim()) {
      setFormError("Please enter your first name, valid email, and phone number.");
      return;
    }
    setFormError(null);
    const id = `live-${Date.now()}`;
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const ts = new Date().toISOString();
    setPayloadTimestamp(ts);

    const newLead: CrmLead = {
      id,
      name: fullName,
      phone: phone.trim(),
      email: email.trim(),
      visitLabel: liveScore.visitLabel,
      insurance: liveScore.insuranceLabel,
      caseValue: liveScore.estimatedCaseValue,
      estCoverage: liveScore.estimatedInsuranceSavings,
      score: liveScore.score,
      stage: "insurance-checked",
      source: "Web Qualifier Funnel",
      createdAt: "Just now",
      isLiveSubmission: true,
      messages: [
        {
          id: `${id}-m1`,
          sender: "ai",
          text: buildSmsPreview(firstName.trim(), liveScore),
          time: "Just now",
        },
      ],
    };

    setSubmittedLeadId(id);
    onLeadSubmitted(newLead);
  }

  function handleSelectSlot(slotId: string) {
    setSelectedSlotId(slotId);
    const slot = CHAIR_SLOTS.find((s) => s.id === slotId);
    if (slot && submittedLeadId) {
      onSlotBooked(
        submittedLeadId,
        `${slot.date} · ${slot.time} (${slot.provider})`
      );
    }
  }

  function handleReset() {
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setStep(0);
    setFormError(null);
  }

  if (submittedLeadId) {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Estimate & Confirmation Summary */}
          <div className="rounded-[28px] border border-white/10 bg-charcoal-card p-6 text-pure sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Live Submission Synced
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-inverse">
                Score {liveScore.score}/99 · {liveScore.tier}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl leading-[1.08] text-pure sm:text-4xl">
              Your Treatment &amp;{" "}
              <span className="italic text-lime">PPO Estimate</span> is ready,{" "}
              {firstName}.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-inverse">
              {liveScore.summaryNote} We already added your profile to the live{" "}
              <strong className="text-pure">Dental GHL CRM</strong> tab so you
              can inspect the pipeline card, SMS thread, and webhook trace.
            </p>

            {/* Numbers Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Est. Total Fee
                </p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-pure">
                  ${liveScore.estimatedCaseValue.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-lime/25 bg-lime/[0.06] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime/90">
                  Est. PPO Credit
                </p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-lime">
                  −${liveScore.estimatedInsuranceSavings.toLocaleString()}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Est. Patient Portion
                </p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-pure">
                  ${liveScore.estimatedPatientPortion.toLocaleString()}
                </p>
                {liveScore.estimatedPatientPortion > 500 ? (
                  <p className="mt-0.5 font-mono text-[10px] text-lime">
                    or ${liveScore.monthly0Apr}/mo (0% APR)
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInspectCrm(submittedLeadId)}
                className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
              >
                Inspect in GHL CRM
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-pure transition-colors hover:border-white/35"
              >
                Start another patient
              </button>
            </div>
          </div>

          {/* Chair Slot Picker */}
          <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-pearl p-6 text-ink sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Hold a Chair Slot
                </span>
                <span className="font-mono text-[11px] text-muted-ink">
                  {liveScore.recommendedChairDuration}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                Pick a preferred arrival time
              </h3>
              <p className="mt-1.5 text-sm text-muted-ink">
                Clicking a slot promotes your lead directly to{" "}
                <strong>Chair Booked</strong> inside the Dental GHL CRM.
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {CHAIR_SLOTS.map((slot) => {
                  const active = selectedSlotId === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => handleSelectSlot(slot.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        active
                          ? "border-charcoal bg-charcoal text-pure shadow-sm"
                          : "border-line bg-pure text-ink hover:border-charcoal/40"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          {slot.date} · {slot.time}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            active ? "text-muted-inverse" : "text-muted-ink"
                          }`}
                        >
                          {slot.provider} · Brookdale Suite
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                          active
                            ? "bg-lime text-charcoal font-semibold"
                            : "bg-pearl text-ink"
                        }`}
                      >
                        {active ? "Held" : "Hold"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedSlot ? (
              <div className="mt-5 rounded-2xl border border-charcoal/10 bg-lime/40 px-4 py-3 text-xs font-medium text-charcoal">
                Chair held for <strong>{selectedSlot.date}</strong> at{" "}
                <strong>{selectedSlot.time}</strong> — CRM stage updated to{" "}
                <strong>Chair Booked</strong>.
              </div>
            ) : (
              <p className="mt-5 text-xs text-muted-ink">
                Illustrative concept demo — no real appointments are scheduled.
              </p>
            )}
          </div>
        </div>

        <AutomationTrace
          payload={webhookPayload}
          smsText={smsPreview}
          patientName={`${firstName} ${lastName}`.trim()}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main 4-Step Qualifier Card */}
      <div className="rounded-[28px] border border-white/10 bg-pure p-6 text-ink shadow-xl sm:p-8 lg:col-span-8">
        {/* Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
              Step {step + 1} of {STEPS.length} · New Patient Qualifier
            </p>
            <h2 className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
              {step === 0
                ? "What brings you in today?"
                : step === 1
                  ? "How do you plan to cover your visit?"
                  : step === 2
                    ? "Comfort preferences & timing"
                    : "Where should we send your estimate?"}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {STEPS.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                onClick={() => {
                  if (idx <= step) setStep(idx);
                }}
                aria-label={`Step ${s.number}: ${s.label}`}
                className={`h-2 rounded-full transition-all ${
                  idx === step
                    ? "w-8 bg-charcoal"
                    : idx < step
                      ? "w-4 bg-lime-hover"
                      : "w-4 bg-line-strong"
                }`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6"
          >
            {/* STEP 1: Visit Type */}
            {step === 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {FUNNEL_VISIT_OPTIONS.map((option) => {
                  const selected = visitType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setVisitType(option.value)}
                      className={`group rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-charcoal bg-charcoal text-pure shadow-sm"
                          : "border-line bg-pearl/60 text-ink hover:border-charcoal/40 hover:bg-pearl"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold">{option.label}</p>
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-lime bg-lime text-charcoal"
                              : "border-line-strong bg-pure"
                          }`}
                        >
                          {selected ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : null}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs ${
                          selected ? "text-muted-inverse" : "text-muted-ink"
                        }`}
                      >
                        {option.sublabel}
                      </p>
                      <p
                        className={`mt-3 font-mono text-[11px] tabular-nums ${
                          selected ? "text-lime" : "text-muted-ink"
                        }`}
                      >
                        Est. plan value ~${option.baseValue.toLocaleString()}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* STEP 2: Insurance */}
            {step === 1 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {FUNNEL_INSURANCE_OPTIONS.map((option) => {
                  const selected = insurance === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setInsurance(option.value)}
                      className={`rounded-2xl border p-5 text-left transition-all ${
                        selected
                          ? "border-charcoal bg-charcoal text-pure shadow-sm"
                          : "border-line bg-pearl/60 text-ink hover:border-charcoal/40 hover:bg-pearl"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold">{option.label}</p>
                        <ShieldCheck
                          className={`h-4 w-4 shrink-0 ${
                            selected ? "text-lime" : "text-muted-ink"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p
                        className={`mt-1.5 text-xs ${
                          selected ? "text-muted-inverse" : "text-muted-ink"
                        }`}
                      >
                        {option.sublabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* STEP 3: Comfort & Timeline */}
            {step === 2 ? (
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                    Primary goal or comfort note
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_CONCERN_OPTIONS.map((option) => {
                      const selected = concern === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setConcern(option.value)}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? "border-charcoal bg-charcoal text-pure"
                              : "border-line bg-pearl/60 text-ink hover:border-charcoal/40"
                          }`}
                        >
                          <p className="text-sm font-semibold">{option.label}</p>
                          <p
                            className={`mt-1 text-xs ${
                              selected ? "text-muted-inverse" : "text-muted-ink"
                            }`}
                          >
                            {option.sublabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                    Ideal timing
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {FUNNEL_TIMELINE_OPTIONS.map((option) => {
                      const selected = timeline === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setTimeline(option.value)}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? "border-charcoal bg-lime text-charcoal"
                              : "border-line bg-pearl/60 text-ink hover:border-charcoal/40"
                          }`}
                        >
                          <p className="text-sm font-semibold">{option.label}</p>
                          <p
                            className={`mt-1 text-xs ${
                              selected ? "text-charcoal/80" : "text-muted-ink"
                            }`}
                          >
                            {option.sublabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}

            {/* STEP 4: Contact */}
            {step === 3 ? (
              <form id="vela-funnel-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-pearl px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-ink">
                    <Sparkles className="h-4 w-4 shrink-0 text-charcoal" aria-hidden="true" />
                    <span>Testing the live funnel → CRM sync?</span>
                  </div>
                  <button
                    type="button"
                    onClick={handlePrefillSample}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-1.5 text-xs font-semibold text-lime transition-colors hover:bg-charcoal-elevated"
                  >
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Prefill sample patient
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="funnel-first-name"
                      className="text-xs font-semibold text-ink"
                    >
                      First name *
                    </label>
                    <input
                      id="funnel-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Claire"
                      className="mt-1.5 w-full rounded-xl border border-line bg-pearl/50 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-charcoal focus:bg-pure"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="funnel-last-name"
                      className="text-xs font-semibold text-ink"
                    >
                      Last name
                    </label>
                    <input
                      id="funnel-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Alvarez"
                      className="mt-1.5 w-full rounded-xl border border-line bg-pearl/50 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-charcoal focus:bg-pure"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="funnel-email"
                      className="text-xs font-semibold text-ink"
                    >
                      Email address *
                    </label>
                    <input
                      id="funnel-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@example.com"
                      className="mt-1.5 w-full rounded-xl border border-line bg-pearl/50 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-charcoal focus:bg-pure"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="funnel-phone"
                      className="text-xs font-semibold text-ink"
                    >
                      Mobile phone *
                    </label>
                    <input
                      id="funnel-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 555-0188"
                      className="mt-1.5 w-full rounded-xl border border-line bg-pearl/50 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-charcoal focus:bg-pure"
                    />
                  </div>
                </div>

                {formError ? (
                  <p className="text-xs font-medium text-red-700">{formError}</p>
                ) : null}

                <p className="text-[11px] text-muted-ink">
                  Demo mode only — submitting routes a simulated patient lead
                  into the Dental GHL CRM tab right next to this form. Zero real
                  SMS messages or PHI are stored.
                </p>
              </form>
            ) : null}
          </motion.div>
        </AnimatePresence>

        {/* Footer Controls */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-charcoal/40 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-2.5 text-sm font-semibold text-pure transition-colors hover:bg-charcoal-elevated"
            >
              Continue
              <ArrowRight className="h-4 w-4 text-lime" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              form="vela-funnel-form"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
            >
              See Estimate &amp; Sync CRM
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Preview Sidebar */}
      <aside className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-charcoal-card p-6 text-pure lg:col-span-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
              Live Pre-Check
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-pure">
              {liveScore.tier}
            </span>
          </div>

          <p className="mt-4 font-serif text-3xl text-pure">
            {liveScore.visitLabel}
          </p>
          <p className="mt-1 text-xs text-muted-inverse">
            {liveScore.insuranceLabel}
          </p>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-inverse">Est. case value</span>
              <span className="font-mono font-medium tabular-nums text-pure">
                ${liveScore.estimatedCaseValue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-inverse">Est. PPO credit</span>
              <span className="font-mono font-medium tabular-nums text-lime">
                −${liveScore.estimatedInsuranceSavings.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-medium text-pure">Est. patient portion</span>
              <span className="font-sans text-xl font-semibold tabular-nums text-pure">
                ${liveScore.estimatedPatientPortion.toLocaleString()}
              </span>
            </div>
            {liveScore.estimatedPatientPortion > 500 ? (
              <p className="text-right font-mono text-[11px] text-lime">
                ≈ ${liveScore.monthly0Apr}/mo at 0% APR (12 mo)
              </p>
            ) : null}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-pure">
              <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {liveScore.recommendedChairDuration}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
              {liveScore.summaryNote}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-mono uppercase tracking-[0.14em] text-muted-inverse">
              Lead Priority Score
            </span>
            <span className="font-mono font-semibold tabular-nums text-lime">
              {liveScore.score} / 99
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-lime"
              animate={{ width: `${liveScore.score}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28 }}
            />
          </div>
        </div>
      </aside>
    </div>
  );
}
