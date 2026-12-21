"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Webhook,
  Zap,
} from "lucide-react";

interface AutomationTraceProps {
  payload: Record<string, unknown>;
  smsText: string;
  patientName?: string;
  compact?: boolean;
}

const TRACE_STEPS = [
  {
    id: "trigger",
    label: "Web / Missed-Call Trigger",
    detail: "Signed webhook captured · 18 ms",
    ms: "0.02s",
    icon: Webhook,
  },
  {
    id: "insurance",
    label: "AI Insurance Pre-Check",
    detail: "PPO carrier parsed & coverage estimated",
    ms: "0.9s",
    icon: ShieldCheck,
  },
  {
    id: "pipeline",
    label: "GHL Chair Pipeline Upsert",
    detail: "Contact tagged & front-desk alert queued",
    ms: "1.8s",
    icon: Zap,
  },
  {
    id: "sms",
    label: "Instant SMS & Intake Link",
    detail: "Speed-to-lead reply sent to patient",
    ms: "2.6s",
    icon: MessageSquare,
  },
] as const;

export function AutomationTrace({
  payload,
  smsText,
  patientName = "Patient",
  compact = false,
}: AutomationTraceProps) {
  const [mounted, setMounted] = useState(false);
  const rawReduced = useReducedMotion();
  const reduced = mounted && Boolean(rawReduced);

  const [activeStep, setActiveStep] = useState<number>(3);
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (reduced) {
      setActiveStep(TRACE_STEPS.length - 1);
      return;
    }

    setActiveStep(0);
    const t1 = window.setTimeout(() => setActiveStep(1), 950);
    const t2 = window.setTimeout(() => setActiveStep(2), 1950);
    const t3 = window.setTimeout(() => setActiveStep(3), 2950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [replayKey, reduced]);

  const jsonString = JSON.stringify(payload, null, 2);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={`rounded-[24px] border border-white/10 bg-charcoal-card text-pure ${
        compact ? "p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime/15 text-lime">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-pure">
              Live Automation Trace
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-inverse">
              Simulated webhook · 4-step dispatch
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-pure transition-colors hover:border-lime/50 hover:text-lime"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay 4s Trace
        </button>
      </div>

      {/* 4-Step Execution Timeline */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {TRACE_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isComplete = index <= activeStep;
          const isCurrent = index === activeStep && activeStep < TRACE_STEPS.length - 1;
          return (
            <div
              key={`${step.id}-${replayKey}`}
              className={`relative rounded-2xl border p-3.5 transition-all duration-300 ${
                isComplete
                  ? "border-lime/40 bg-lime/[0.06]"
                  : "border-white/10 bg-white/[0.02] opacity-60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    isComplete
                      ? "bg-lime text-charcoal"
                      : "bg-white/10 text-muted-inverse"
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-lime/90">
                  {step.ms}
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold text-pure">
                {step.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted-inverse">
                {step.detail}
              </p>
              {isCurrent && !reduced ? (
                <motion.span
                  layoutId={`trace-pulse-${compact ? "c" : "f"}`}
                  className="mt-2.5 block h-0.5 w-full rounded-full bg-lime"
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* SMS Preview + JSON Webhook */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* Charcoal/Lime SMS Mockup */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-charcoal p-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-pure">
                SMS to {patientName.split(" ")[0] || "Patient"}
              </span>
            </div>
            <span className="rounded-full bg-lime/15 px-2 py-0.5 font-mono text-[10px] text-lime">
              29 sec
            </span>
          </div>
          <div className="mt-4 flex flex-1 flex-col justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${replayKey}-${activeStep >= 3 ? "sent" : "typing"}`}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl rounded-bl-sm bg-lime p-3.5 text-xs leading-relaxed font-medium text-charcoal shadow-sm"
              >
                {activeStep >= 3 || reduced
                  ? smsText
                  : "Checking PPO benefits & drafting speed-to-lead reply…"}
              </motion.div>
            </AnimatePresence>
            <p className="mt-2.5 font-mono text-[10px] text-white/45">
              Vela Dental Studio · (512) 555-0143 · Demo SMS only
            </p>
          </div>
        </div>

        {/* Copyable JSON Payload */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-[#0B0D0C] p-4 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-muted-inverse">
              <Code2 className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-pure">
                GHL / n8n Webhook Payload
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/80 transition-colors hover:border-lime/50 hover:text-lime"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-lime" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 max-h-56 overflow-auto font-mono text-[11px] leading-relaxed text-[#D7E3BE]">
            <code>{jsonString}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
