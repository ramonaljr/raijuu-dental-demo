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
  FUNNEL_CONCERN_OPTIONS,
  FUNNEL_INSURANCE_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  FUNNEL_VISIT_OPTIONS,
  buildSmsPreview,
  scoreDentalLead,
  type CrmLead,
} from "@/lib/vela-data";
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  subscribeBusyEvents,
  useFunnelCurrency,
  type SlotOption,
} from "@/components/crm/funnel";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";

export interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;
const CHAIR_TIMES = ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] as const;

interface DentalDraftState {
  step: number;
  visitType: string;
  insurance: string;
  concern: string;
  timeline: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface FunnelFlowProps {
  initialVisit?: string;
  initialInsurance?: string;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slot: BookedSlotPayload | string) => void;
  onInspectCrm: (leadId?: string) => void;
}

const STEPS = [
  { number: "01", label: "Visit Type" },
  { number: "02", label: "Insurance" },
  { number: "03", label: "Comfort" },
  { number: "04", label: "Contact" },
] as const;

/** What each step needs before the patient can move on */
const STEP_QUESTIONS: Record<string, string>[] = [
  { visit: "a visit type" },
  { insurance: "how you plan to pay" },
  { concern: "a comfort preference", timeline: "a time" },
];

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
    [initialVisit],
  );

  const validInsurance = useMemo(
    () =>
      FUNNEL_INSURANCE_OPTIONS.some((o) => o.value === initialInsurance)
        ? (initialInsurance as string)
        : "delta-ppo",
    [initialInsurance],
  );

  const guide = useStepGuide();
  const { pick } = guide;
  const [step, setStep] = useState(0);
  const [visitType, setVisitType] = useState(validVisit);
  const [insurance, setInsurance] = useState(validInsurance);
  const [concern, setConcern] = useState<string>("routine-refresh");
  const [timeline, setTimeline] = useState<string>("asap");

  const { formatMoney } = useFunnelCurrency(CRM_LOOK.storageKey);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<SlotOption[]>([]);

  useEffect(() => {
    const saved = loadFunnelDraft<DentalDraftState>(DRAFT_KEY);
    if (saved) {
      if (typeof saved.step === "number" && saved.step >= 0 && saved.step <= 3) {
        setStep(saved.step);
      }
      if (saved.visitType && FUNNEL_VISIT_OPTIONS.some((o) => o.value === saved.visitType)) {
        setVisitType(saved.visitType);
        pick("visit");
      }
      if (saved.insurance && FUNNEL_INSURANCE_OPTIONS.some((o) => o.value === saved.insurance)) {
        setInsurance(saved.insurance);
        pick("insurance");
      }
      if (saved.concern && FUNNEL_CONCERN_OPTIONS.some((o) => o.value === saved.concern)) {
        setConcern(saved.concern);
        pick("concern");
      }
      if (saved.timeline && FUNNEL_TIMELINE_OPTIONS.some((o) => o.value === saved.timeline)) {
        setTimeline(saved.timeline);
        pick("timeline");
      }
      if (typeof saved.firstName === "string") setFirstName(saved.firstName);
      if (typeof saved.lastName === "string") setLastName(saved.lastName);
      if (typeof saved.email === "string") setEmail(saved.email);
      if (typeof saved.phone === "string") setPhone(saved.phone);
      setDraftRestored(true);
    }
    setDraftHydrated(true);
  }, [pick]);

  useEffect(() => {
    if (!draftHydrated || submittedLeadId) return;
    const hasProgress =
      step > 0 ||
      [firstName, lastName, email, phone].some((v) => v.trim().length > 0);
    if (!hasProgress) return;
    saveFunnelDraft<DentalDraftState>(DRAFT_KEY, {
      step,
      visitType,
      insurance,
      concern,
      timeline,
      firstName,
      lastName,
      email,
      phone,
    });
  }, [
    draftHydrated,
    submittedLeadId,
    step,
    visitType,
    insurance,
    concern,
    timeline,
    firstName,
    lastName,
    email,
    phone,
  ]);

  useEffect(() => {
    let active = true;
    const buildSlots = (busyEvents: ReturnType<typeof readBusyEvents>) => {
      const groups = generateUpcomingSlots({
        days: 2,
        includeWeekends: false,
        times: CHAIR_TIMES,
        durationMinutes: 60,
        busyEvents,
      });
      const flat = groups.flatMap((g) => g.slots).slice(0, 4).map((slot, idx) => ({
        ...slot,
        resource: idx % 2 === 0 ? "Dr. Patel" : "Dr. Morales",
      }));
      if (active) setAvailableSlots(flat);
    };
    const refresh = () => {
      const localBusy = readBusyEvents(CRM_LOOK.storageKey);
      buildSlots(localBusy);
      void fetchLiveBusyEvents(CRM_LOOK.basePath).then((liveBusy) => {
        if (active && liveBusy.length > 0) {
          buildSlots([...localBusy, ...liveBusy]);
        }
      });
    };
    refresh();
    const unsubscribe = subscribeBusyEvents(CRM_LOOK.storageKey, refresh);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (
      initialVisit &&
      FUNNEL_VISIT_OPTIONS.some((o) => o.value === initialVisit)
    ) {
      setVisitType(initialVisit);
      pick("visit");
    }
  }, [initialVisit, pick]);

  useEffect(() => {
    if (
      initialInsurance &&
      FUNNEL_INSURANCE_OPTIONS.some((o) => o.value === initialInsurance)
    ) {
      setInsurance(initialInsurance);
      pick("insurance");
    }
  }, [initialInsurance, pick]);

  const liveScore = useMemo(
    () =>
      scoreDentalLead({
        visitType,
        insurance,
        concern,
        timeline,
      }),
    [visitType, insurance, concern, timeline],
  );

  const selectedSlot = availableSlots.find((s) => s.id === selectedSlotId);
  const selectedSlotLabel = selectedSlot
    ? `${selectedSlot.dayLabel} · ${selectedSlot.timeLabel} (${selectedSlot.resource ?? "Dr. Patel"})`
    : undefined;

  const smsPreview = useMemo(
    () => buildSmsPreview(firstName || "Claire", liveScore, selectedSlotLabel),
    [firstName, liveScore, selectedSlotLabel],
  );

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
      setFormError(
        "Please enter your first name, valid email, and phone number.",
      );
      focusFirstInvalid(event.currentTarget);
      return;
    }
    setFormError(null);
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    const id = `live-${Date.now()}`;

    if (isHoneypotTripped(honeypot)) {
      setSubmittedLeadId(id);
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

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

  function handleSelectSlot(slot: SlotOption) {
    if (slot.busy) return;
    setSelectedSlotId(slot.id);
    const resource = slot.resource ?? "Dr. Patel";
    const label = `${slot.dayLabel} · ${slot.timeLabel} (${resource})`;
    if (submittedLeadId) {
      onSlotBooked(submittedLeadId, {
        label,
        start: slot.start,
        end: slot.end,
        resource,
      });
    }
  }

  function handleReset() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setHoneypot("");
    setVisitType(validVisit);
    setInsurance(validInsurance);
    setConcern("routine-refresh");
    setTimeline("asap");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setStep(0);
    setFormError(null);
    guide.reset();
  }

  if (submittedLeadId) {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Estimate & Confirmation Summary */}
          <div className="rounded-[28px] border border-white/10 bg-charcoal-card p-6 text-pure sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[12px] font-semibold text-charcoal">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Sent to the CRM
              </span>
            </div>

            <StepHeading ready={guide.ready} className="mt-5 font-medium tracking-[-0.035em] text-3xl leading-[1.08] text-pure sm:text-4xl">
              Your Treatment &amp;{" "}
              <span className="text-lime">PPO Estimate</span> is ready,{" "}
              {firstName}.
            </StepHeading>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-inverse">
              This is for your {liveScore.visitLabel} with{" "}
              {liveScore.insuranceLabel}. Pick a time below, or open the{" "}
              <strong className="text-pure">Dental CRM</strong> tab to see how the
              practice receives it.
            </p>

            {/* Numbers Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[12px] text-muted-inverse">Est. Total Fee</p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-pure">
                  {formatMoney(liveScore.estimatedCaseValue)}
                </p>
              </div>
              <div className="rounded-2xl border border-lime/25 bg-lime/[0.06] p-4">
                <p className="text-[12px] text-lime/90">Est. PPO Credit</p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-lime">
                  −{formatMoney(liveScore.estimatedInsuranceSavings)}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-1">
                <p className="text-[12px] text-muted-inverse">
                  Est. Patient Portion
                </p>
                <p className="mt-1.5 font-sans text-2xl font-semibold tabular-nums text-pure">
                  {formatMoney(liveScore.estimatedPatientPortion)}
                </p>
                {liveScore.estimatedPatientPortion > 500 ? (
                  <p className="mt-0.5 text-[12px] text-lime">
                    or {formatMoney(liveScore.monthly0Apr)}/mo (0% APR)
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
                See it in the CRM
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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1 text-[12px] text-lime">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Hold a Chair Slot
                </span>
                <span className="text-[12px] text-muted-ink">
                  {liveScore.recommendedChairDuration}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">
                Pick a preferred arrival time
              </h3>
              <p className="mt-1.5 text-sm text-muted-ink">
                Choose the time that suits you. You can then see the booking land
                in the CRM tab.
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {availableSlots.length === 0 ? (
                  <p className="rounded-2xl border border-line bg-pure px-4 py-3 text-xs text-muted-ink">
                    Checking open chair times...
                  </p>
                ) : (
                  availableSlots.map((slot) => {
                    const active = selectedSlotId === slot.id;
                    const provider = slot.resource ?? "Dr. Patel";
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={slot.busy}
                        aria-pressed={active}
                        onClick={() => handleSelectSlot(slot)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                          slot.busy
                            ? "cursor-not-allowed border-line bg-pearl/70 text-muted-ink opacity-60"
                            : active
                              ? "border-charcoal bg-charcoal text-pure shadow-sm"
                              : "border-line bg-pure text-ink hover:border-charcoal/40"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {slot.dayLabel} · {slot.timeLabel}
                          </p>
                          <p
                            className={`mt-0.5 text-xs ${
                              active ? "text-muted-inverse" : "text-muted-ink"
                            }`}
                          >
                            {provider} · Brookdale Suite
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[12px] ${
                            slot.busy
                              ? "bg-line text-muted-ink"
                              : active
                                ? "bg-lime text-charcoal font-semibold"
                                : "bg-pearl text-ink"
                          }`}
                        >
                          {slot.busy ? "Booked" : active ? "Held" : "Hold"}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {selectedSlot ? (
              <div className="mt-5 rounded-2xl border border-charcoal/10 bg-lime/40 px-4 py-3 text-xs font-medium text-charcoal">
                Chair held for <strong>{selectedSlot.dayLabel}</strong> at{" "}
                <strong>{selectedSlot.timeLabel}</strong>.
              </div>
            ) : (
              <p className="mt-5 text-xs text-muted-ink">
                This is a demo, so no real appointments are scheduled.
              </p>
            )}
          </div>
        </div>

        <NextSteps
          {...CRM_LOOK}
          name={firstName}
          message={smsPreview}
          recipientEmail={email}
          recipientPhone={phone}
          calendarInvite={
            selectedSlot
              ? {
                  title: `${liveScore.visitLabel} — Vela Dental`,
                  start: selectedSlot.start,
                  end: selectedSlot.end,
                  location: "Brookdale Suite · Vela Dental Studio",
                  description: `Patient: ${firstName} ${lastName}`.trim() + `\nInsurance: ${liveScore.insuranceLabel}\nProvider: ${selectedSlot.resource ?? "Dr. Patel"}`,
                }
              : null
          }
          receipt={{
            title: "Vela Dental Estimate & Request",
            referenceId: submittedLeadId,
            summaryLines: [
              { label: "Patient", value: `${firstName} ${lastName}`.trim() },
              { label: "Visit type", value: liveScore.visitLabel },
              { label: "Insurance", value: liveScore.insuranceLabel },
              { label: "Est. total fee", value: formatMoney(liveScore.estimatedCaseValue) },
              { label: "Est. PPO credit", value: `−${formatMoney(liveScore.estimatedInsuranceSavings)}` },
              { label: "Est. patient portion", value: formatMoney(liveScore.estimatedPatientPortion) },
              ...(selectedSlotLabel
                ? [{ label: "Chair hold", value: selectedSlotLabel }]
                : []),
            ],
            footer: "Demo estimate only — final coverage is confirmed prior to treatment.",
          }}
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
            <p className="text-[12px] text-muted-ink">
              Step {step + 1} of {STEPS.length} · New patient request
            </p>
            <StepHeading
              key={step} ready={guide.ready} className="mt-1 font-medium tracking-[-0.035em] text-2xl text-ink sm:text-3xl">
              {step === 0
                ? "What brings you in today?"
                : step === 1
                  ? "How do you plan to cover your visit?"
                  : step === 2
                    ? "Comfort preferences & timing"
                    : "Where should we send your estimate?"}
            </StepHeading>
          </div>

          <div className="flex items-center gap-1.5">
            {STEPS.map((s, idx) => (
              <button
                key={s.number}
                type="button" aria-current={idx === step ? "step" : undefined}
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

        {draftRestored ? (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-line bg-pearl/70 px-3.5 py-2 text-xs text-muted-ink">
            <span>Draft restored</span>
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold text-ink underline underline-offset-2 hover:text-charcoal"
            >
              Start over
            </button>
          </div>
        ) : null}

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
              <div role="group" aria-label="Visit type" className="grid gap-3 sm:grid-cols-2">
                {FUNNEL_VISIT_OPTIONS.map((option) => {
                  const selected = guide.picked("visit") && visitType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setVisitType(option.value); guide.pick("visit"); }}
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
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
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
                        className={`mt-3 text-[12px] tabular-nums ${
                          selected ? "text-lime" : "text-muted-ink"
                        }`}
                      >
                        Est. plan value ~{formatMoney(option.baseValue)}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* STEP 2: Insurance */}
            {step === 1 ? (
              <div role="group" aria-label="Insurance" className="grid gap-3 sm:grid-cols-2">
                {FUNNEL_INSURANCE_OPTIONS.map((option) => {
                  const selected = guide.picked("insurance") && insurance === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setInsurance(option.value); guide.pick("insurance"); }}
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
                  <p className="text-[12px] text-muted-ink">
                    Primary goal or comfort note
                  </p>
                  <div role="group" aria-label="Goal or comfort note" className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {FUNNEL_CONCERN_OPTIONS.map((option) => {
                      const selected = guide.picked("concern") && concern === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button" aria-pressed={selected}
                          onClick={() => { setConcern(option.value); guide.pick("concern"); }}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? "border-charcoal bg-charcoal text-pure"
                              : "border-line bg-pearl/60 text-ink hover:border-charcoal/40"
                          }`}
                        >
                          <p className="text-sm font-semibold">
                            {option.label}
                          </p>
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
                  <p className="text-[12px] text-muted-ink">Ideal timing</p>
                  <div role="group" aria-label="Timing" className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {FUNNEL_TIMELINE_OPTIONS.map((option) => {
                      const selected = guide.picked("timeline") && timeline === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button" aria-pressed={selected}
                          onClick={() => { setTimeline(option.value); guide.pick("timeline"); }}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? "border-charcoal bg-lime text-charcoal"
                              : "border-line bg-pearl/60 text-ink hover:border-charcoal/40"
                          }`}
                        >
                          <p className="text-sm font-semibold">
                            {option.label}
                          </p>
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
              <form
                id="vela-funnel-form"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-pearl px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-ink">
                    <Sparkles
                      className="h-4 w-4 shrink-0 text-charcoal"
                      aria-hidden="true"
                    />
                    <span>Just trying it out?</span>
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

                <HoneypotField value={honeypot} onChange={setHoneypot} />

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
 aria-invalid={Boolean(formError) && !firstName.trim()}
 aria-describedby={Boolean(formError) && !firstName.trim() ? "funnel-error" : undefined}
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
 aria-invalid={Boolean(formError) && !email.trim().includes("@")}
 aria-describedby={Boolean(formError) && !email.trim().includes("@") ? "funnel-error" : undefined}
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
 aria-invalid={Boolean(formError) && !phone.trim()}
 aria-describedby={Boolean(formError) && !phone.trim() ? "funnel-error" : undefined}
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
                  <p id="funnel-error" role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                ) : null}

                <p className="text-[12px] text-muted-ink">
                  This is a demo. Sending it adds a sample patient into the
                  Dental CRM tab right next to this form. Zero real SMS messages
                  or PHI are stored.
                </p>
              </form>
            ) : null}
          </motion.div>
        </AnimatePresence>

        <StepPrompt className="mt-5 text-red-700">{guide.prompt}</StepPrompt>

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
              onClick={() => {
                if (guide.check(STEP_QUESTIONS[step]))
                  setStep((s) => Math.min(3, s + 1));
              }}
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
              See my estimate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Preview Sidebar */}
      <aside className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-charcoal-card p-6 text-pure lg:col-span-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-lime">Your estimate so far</span>
          </div>

          <p className="mt-4 font-medium tracking-[-0.035em] text-3xl text-pure">
            {guide.picked("visit") ? liveScore.visitLabel : "Choose a visit type"}
          </p>
          <p className="mt-1 text-xs text-muted-inverse">
            {guide.picked("insurance")
              ? liveScore.insuranceLabel
              : "Insurance not chosen yet"}
          </p>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-inverse">Est. total fee</span>
              <span className="font-medium tabular-nums text-pure">
                {guide.picked("visit")
                  ? formatMoney(liveScore.estimatedCaseValue)
                  : "Not yet"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-inverse">Est. PPO credit</span>
              <span className="font-medium tabular-nums text-lime">
                {guide.picked("visit", "insurance")
                  ? `−${formatMoney(liveScore.estimatedInsuranceSavings)}`
                  : "Not yet"}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-medium text-pure">
                Est. patient portion
              </span>
              <span className="font-sans text-xl font-semibold tabular-nums text-pure">
                {guide.picked("visit", "insurance")
                  ? formatMoney(liveScore.estimatedPatientPortion)
                  : "Not yet"}
              </span>
            </div>
            {guide.picked("visit", "insurance") &&
            liveScore.estimatedPatientPortion > 500 ? (
              <p className="text-right text-[12px] text-lime">
                ≈ {formatMoney(liveScore.monthly0Apr)}/mo at 0% APR (12 mo)
              </p>
            ) : null}
          </div>

          {guide.picked("visit") ? (
            <p className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-semibold text-pure">
              <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {liveScore.recommendedChairDuration}
            </p>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
