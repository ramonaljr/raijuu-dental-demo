"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  GitBranch,
  Kanban,
  MessageSquare,
  PhoneCall,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  buildSmsPreview,
  buildWebhookPayload,
  scoreDentalLead,
  type CrmLead,
  type CrmStageId,
} from "@/lib/vela-data";
import { AutomationTrace } from "@/components/funnel/automation-trace";

type CrmSubTab = "opportunities" | "conversations" | "automations";

interface CrmDashboardProps {
  leads: CrmLead[];
  selectedLeadId: string | null;
  onSelectLead: (leadId: string) => void;
  onAdvanceStage: (leadId: string) => void;
  onSimulateLead: (lead: CrmLead) => void;
  onAutoPromoteLead: (leadId: string, nextStage: CrmStageId) => void;
  onAppendMessage: (
    leadId: string,
    sender: "patient" | "clinic" | "ai",
    text: string
  ) => void;
}

const QUICK_REPLIES = [
  "Yes, Delta Dental PPO",
  "Can I come Thursday at 2 PM?",
  "Do you offer 0% financing?",
] as const;

const WORKFLOW_NODES = [
  {
    id: "trigger",
    step: "01",
    title: "Web / Missed-Call Trigger",
    subtitle: "Captures intake form or missed inbound call in <20 ms",
    metric: "Instant",
    icon: PhoneCall,
  },
  {
    id: "insurance",
    step: "02",
    title: "AI Insurance Pre-Check",
    subtitle: "Parses PPO carrier, estimates annual max & co-pay",
    metric: "1.4s avg",
    icon: ShieldCheck,
  },
  {
    id: "pipeline",
    step: "03",
    title: "GHL Chair Pipeline",
    subtitle: "Upserts contact, scores urgency & assigns stage",
    metric: "Auto-tag",
    icon: Kanban,
  },
  {
    id: "desk",
    step: "04",
    title: "Front-Desk Alert",
    subtitle: "Pings Austin coordinator on emergency or high-value cases",
    metric: "Priority",
    icon: Zap,
  },
  {
    id: "sms",
    step: "05",
    title: "Instant SMS & Intake Link",
    subtitle: "2-way text holds chair slot & sends 60-sec mobile form",
    metric: "29 sec",
    icon: MessageSquare,
  },
] as const;

function getAiResponseForChip(text: string, lead: CrmLead): string {
  const lower = text.toLowerCase();
  if (lower.includes("delta")) {
    return `Got it! We're in-network with Delta Dental PPO at Vela Dental Studio. Your ${lead.visitLabel} shows est. $${Math.max(lead.estCoverage, 500).toLocaleString()} in eligible benefits. Want us to hold Thursday at 2:00 PM?`;
  }
  if (lower.includes("thursday") || lower.includes("2 pm")) {
    return `Yes! Thursday at 2:00 PM is open with Dr. Patel at our Brookdale Suite. I've tentatively held it for your ${lead.visitLabel}—reply YES and I'll text your 60-sec digital intake link.`;
  }
  if (lower.includes("financing") || lower.includes("0%")) {
    const monthly = Math.max(42, Math.round((lead.caseValue - lead.estCoverage) / 12));
    return `Absolutely—we offer 12-month 0% APR in-house financing with no hard credit pull to preview. Based on your estimate, that's about $${monthly}/mo after PPO credits.`;
  }
  return `Thanks ${lead.name.split(" ")[0]}! Our front desk received your note and is locking in details for your ${lead.visitLabel}.`;
}

export function CrmDashboard({
  leads,
  selectedLeadId,
  onSelectLead,
  onAdvanceStage,
  onSimulateLead,
  onAutoPromoteLead,
  onAppendMessage,
}: CrmDashboardProps) {
  const [mounted, setMounted] = useState(false);
  const rawReduced = useReducedMotion();
  const reduced = mounted && Boolean(rawReduced);

  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");
  const [simIndex, setSimIndex] = useState(0);
  const [draftText, setDraftText] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [activeFlowNode, setActiveFlowNode] = useState(4);
  const timerIdsRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timerIdsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? leads[0] ?? null,
    [leads, selectedLeadId]
  );

  // Live KPI metrics
  const kpis = useMemo(() => {
    const pipelineValue = leads.reduce((sum, l) => sum + l.caseValue, 0);
    const verifiedCount = leads.filter(
      (l) => l.stage !== "new-patient"
    ).length;
    const verifiedPct =
      leads.length > 0 ? Math.round((verifiedCount / leads.length) * 100) : 0;
    const bookedCount = leads.filter(
      (l) => l.stage === "chair-booked" || l.stage === "treatment-plan"
    ).length;

    return { pipelineValue, verifiedPct, bookedCount };
  }, [leads]);

  function handleSimulateClick() {
    const template = CRM_SIMULATED_LEADS[simIndex % CRM_SIMULATED_LEADS.length];
    const newId = `sim-${Date.now()}`;
    const newLead: CrmLead = {
      ...template,
      id: newId,
      createdAt: "Just now",
      stage: "new-patient",
      isLiveSubmission: true,
    };

    setSimIndex((i) => i + 1);
    onSimulateLead(newLead);
    onSelectLead(newId);

    const promoteTimer = window.setTimeout(() => {
      onAutoPromoteLead(newId, "insurance-checked");
    }, 1500);
    timerIdsRef.current.push(promoteTimer);
  }

  function handleSendMessage(text: string) {
    if (!selectedLead || !text.trim()) return;
    const trimmed = text.trim();
    onAppendMessage(selectedLead.id, "patient", trimmed);
    setDraftText("");
    setIsAiTyping(true);

    const aiTimer = window.setTimeout(() => {
      onAppendMessage(
        selectedLead.id,
        "ai",
        getAiResponseForChip(trimmed, selectedLead)
      );
      setIsAiTyping(false);
    }, 750);
    timerIdsRef.current.push(aiTimer);
  }

  function handleReplayWorkflow() {
    if (reduced) {
      setActiveFlowNode(WORKFLOW_NODES.length - 1);
      return;
    }
    setActiveFlowNode(0);
    [1, 2, 3, 4].forEach((nodeIdx) => {
      const t = window.setTimeout(() => setActiveFlowNode(nodeIdx), nodeIdx * 750);
      timerIdsRef.current.push(t);
    });
  }

  const traceScore = useMemo(
    () =>
      scoreDentalLead({
        visitType:
          selectedLead?.visitLabel.toLowerCase().includes("implant")
            ? "implants"
            : selectedLead?.visitLabel.toLowerCase().includes("veneer")
              ? "veneers"
              : selectedLead?.visitLabel.toLowerCase().includes("aligner")
                ? "clear-aligners"
                : selectedLead?.visitLabel.toLowerCase().includes("emergency")
                  ? "emergency"
                  : selectedLead?.visitLabel.toLowerCase().includes("whitening")
                    ? "whitening"
                    : "routine-exam",
        insurance:
          selectedLead?.insurance.toLowerCase().includes("delta")
            ? "delta-ppo"
            : selectedLead?.insurance.toLowerCase().includes("cigna")
              ? "cigna-aetna-ppo"
              : selectedLead?.insurance.toLowerCase().includes("self")
                ? "self-pay"
                : "other-ppo",
        concern: "routine-refresh",
        timeline: "asap",
      }),
    [selectedLead]
  );

  const tracePayload = useMemo(() => {
    const parts = (selectedLead?.name ?? "Claire Alvarez").split(" ");
    const base = buildWebhookPayload({
      firstName: parts[0] ?? "Claire",
      lastName: parts.slice(1).join(" ") || "Alvarez",
      email: selectedLead?.email ?? "claire.alvarez@example.com",
      phone: selectedLead?.phone ?? "(512) 555-0188",
      visitType: "routine-exam",
      insurance: "delta-ppo",
      concern: "routine-refresh",
      timeline: "asap",
      slotLabel: selectedLead?.chairSlot,
      score: traceScore,
    });
    return {
      ...base,
      timestamp: "2026-12-21T16:35:00.000Z",
    };
  }, [selectedLead, traceScore]);

  const traceSms = useMemo(
    () =>
      buildSmsPreview(
        (selectedLead?.name ?? "Claire").split(" ")[0],
        traceScore,
        selectedLead?.chairSlot
      ),
    [selectedLead, traceScore]
  );

  return (
    <div className="space-y-6">
      {/* Command Header + Simulate Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-charcoal-card p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
              Dental GHL Command Center · Live Demo State
            </span>
          </div>
          <h2 className="mt-1.5 font-serif text-2xl text-pure sm:text-3xl">
            Brookdale Austin Patient Pipeline
          </h2>
        </div>

        <button
          type="button"
          onClick={handleSimulateClick}
          className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Simulate Missed-Call / Ad Patient
        </button>
      </div>

      {/* 4-Card Live KPI Strip */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-[22px] border border-white/10 bg-charcoal-card p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
            Treatment Plan Pipeline
          </p>
          <p className="mt-2 font-sans text-2xl font-semibold tabular-nums text-pure sm:text-3xl">
            ${kpis.pipelineValue.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-lime">
            {leads.length} active patient opportunities
          </p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-charcoal-card p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
            Avg. Speed-to-Lead
          </p>
          <p className="mt-2 font-sans text-2xl font-semibold tabular-nums text-lime sm:text-3xl">
            29 sec
          </p>
          <p className="mt-1 text-xs text-muted-inverse">
            Automated missed-call SMS reply
          </p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-charcoal-card p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
            Insurance Verified
          </p>
          <p className="mt-2 font-sans text-2xl font-semibold tabular-nums text-pure sm:text-3xl">
            {kpis.verifiedPct}%
          </p>
          <p className="mt-1 text-xs text-muted-inverse">
            PPO eligibility pre-checked
          </p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-charcoal-card p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
            Chairs Booked
          </p>
          <p className="mt-2 font-sans text-2xl font-semibold tabular-nums text-pure sm:text-3xl">
            {kpis.bookedCount}
          </p>
          <p className="mt-1 text-xs text-muted-inverse">
            Booked or treatment presented
          </p>
        </div>
      </div>

      {/* CRM Sub-Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-charcoal-card p-1.5 sm:w-fit">
        {(
          [
            { id: "opportunities", label: "Opportunities", icon: Kanban },
            { id: "conversations", label: "Conversations", icon: MessageSquare },
            { id: "automations", label: "Automations", icon: GitBranch },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? "text-charcoal" : "text-muted-inverse hover:text-pure"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="crm-subtab-pill"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-lime"
                />
              ) : null}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab Content */}
      <AnimatePresence mode="wait">
        {subTab === "opportunities" ? (
          <motion.div
            key="opportunities"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 xl:grid-cols-12"
          >
            {/* 4-Column Kanban */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 xl:col-span-9">
              {CRM_STAGES.map((stage) => {
                const stageLeads = leads.filter((l) => l.stage === stage.id);
                const stageTotal = stageLeads.reduce(
                  (sum, l) => sum + l.caseValue,
                  0
                );
                return (
                  <div
                    key={stage.id}
                    className="flex min-h-[280px] flex-col rounded-[22px] border border-white/10 bg-charcoal-card p-3.5"
                  >
                    <div className="flex items-start justify-between border-b border-white/10 pb-3">
                      <div>
                        <p className="text-xs font-semibold text-pure">
                          {stage.label}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] tabular-nums text-muted-inverse">
                          ${stageTotal.toLocaleString()}
                        </p>
                      </div>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-lime">
                        {stageLeads.length}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      {stageLeads.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-white/10 px-3 py-6 text-center text-[11px] text-white/40">
                          No patients in this stage
                        </p>
                      ) : (
                        stageLeads.map((lead) => {
                          const isSelected = selectedLead?.id === lead.id;
                          return (
                            <button
                              key={lead.id}
                              type="button"
                              onClick={() => onSelectLead(lead.id)}
                              className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                                isSelected
                                  ? "border-lime bg-lime/[0.08]"
                                  : "border-white/10 bg-charcoal-elevated/80 hover:border-white/25"
                              }`}
                            >
                              {lead.isLiveSubmission ? (
                                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-lime px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-charcoal">
                                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                  LIVE SUBMISSION
                                </span>
                              ) : null}
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-sm font-semibold text-pure">
                                  {lead.name}
                                </p>
                                <span className="font-mono text-[10px] tabular-nums text-lime">
                                  {lead.score}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted-inverse">
                                {lead.visitLabel}
                              </p>
                              <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px]">
                                <span className="font-mono font-semibold tabular-nums text-pure">
                                  ${lead.caseValue.toLocaleString()}
                                </span>
                                <span className="truncate text-white/50">
                                  {lead.source}
                                </span>
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Lead Inspector Panel */}
            {selectedLead ? (
              <aside className="flex flex-col justify-between rounded-[22px] border border-white/10 bg-charcoal-card p-5 xl:col-span-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
                      Lead Inspector
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-pure">
                      {selectedLead.createdAt}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-pure">
                    {selectedLead.name}
                  </h3>
                  <p className="text-xs text-muted-inverse">
                    {selectedLead.phone} · {selectedLead.email}
                  </p>

                  <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-charcoal p-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-inverse">Treatment</span>
                      <span className="text-right font-medium text-pure">
                        {selectedLead.visitLabel}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-inverse">Insurance</span>
                      <span className="text-right font-medium text-pure">
                        {selectedLead.insurance}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-inverse">Est. Value</span>
                      <span className="font-mono font-semibold tabular-nums text-lime">
                        ${selectedLead.caseValue.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-inverse">PPO Credit</span>
                      <span className="font-mono tabular-nums text-pure">
                        ${selectedLead.estCoverage.toLocaleString()}
                      </span>
                    </div>
                    {selectedLead.chairSlot ? (
                      <div className="flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-lime">
                        <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{selectedLead.chairSlot}</span>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    disabled={selectedLead.stage === "treatment-plan"}
                    onClick={() => onAdvanceStage(selectedLead.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:bg-lime-hover disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {selectedLead.stage === "treatment-plan"
                      ? "Final Stage Reached"
                      : "Advance Stage"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTab("conversations")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-pure transition-colors hover:border-lime/50 hover:text-lime"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Open SMS Thread
                  </button>
                </div>
              </aside>
            ) : null}
          </motion.div>
        ) : null}

        {subTab === "conversations" ? (
          <motion.div
            key="conversations"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 lg:grid-cols-12"
          >
            {/* Left Thread List */}
            <div className="rounded-[24px] border border-white/10 bg-charcoal-card p-3.5 lg:col-span-4">
              <p className="px-2 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                2-Way SMS Inbox ({leads.length})
              </p>
              <div className="max-h-[460px] space-y-2 overflow-auto pr-1">
                {leads.map((lead) => {
                  const active = selectedLead?.id === lead.id;
                  const lastMsg = lead.messages[lead.messages.length - 1];
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => onSelectLead(lead.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-lime bg-lime/[0.08]"
                          : "border-white/10 bg-charcoal hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-pure">
                          {lead.name}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-white/45">
                          {lead.createdAt}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-muted-inverse">
                        {lastMsg?.text ?? lead.visitLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Thread */}
            {selectedLead ? (
              <div className="flex flex-col rounded-[24px] border border-white/10 bg-charcoal-card p-5 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-pure">
                        {selectedLead.name}
                      </h3>
                      <span className="rounded-full bg-lime/15 px-2.5 py-0.5 font-mono text-[10px] uppercase text-lime">
                        {selectedLead.source}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-inverse">
                      {selectedLead.visitLabel} · {selectedLead.insurance}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-pure">
                    <Bot className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                    AI Receptionist Armed
                  </span>
                </div>

                {/* Messages */}
                <div className="my-5 flex max-h-[320px] min-h-[240px] flex-1 flex-col gap-3 overflow-auto pr-1">
                  {selectedLead.messages.map((msg) => {
                    const isPatient = msg.sender === "patient";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isPatient ? "items-start" : "items-end"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                            isPatient
                              ? "rounded-bl-sm border border-white/10 bg-charcoal-elevated text-pure"
                              : msg.sender === "ai"
                                ? "rounded-br-sm bg-lime font-medium text-charcoal"
                                : "rounded-br-sm bg-pure font-medium text-charcoal"
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-white/45">
                          {isPatient ? (
                            <User className="h-2.5 w-2.5" aria-hidden="true" />
                          ) : msg.sender === "ai" ? (
                            <Bot className="h-2.5 w-2.5 text-lime" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-2.5 w-2.5 text-pure" aria-hidden="true" />
                          )}
                          {isPatient
                            ? "Patient"
                            : msg.sender === "ai"
                              ? "AI Auto-Reply"
                              : "Front Desk"}{" "}
                          · {msg.time}
                        </span>
                      </div>
                    );
                  })}
                  {isAiTyping ? (
                    <div className="flex items-center justify-end">
                      <span className="rounded-full border border-lime/30 bg-lime/10 px-3.5 py-1.5 font-mono text-[11px] text-lime">
                        AI drafting instant reply…
                      </span>
                    </div>
                  ) : null}
                </div>

                {/* Quick Reply Chips */}
                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                    Simulate patient reply (triggers 750ms AI auto-response)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {QUICK_REPLIES.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleSendMessage(chip)}
                        className="rounded-full border border-lime/35 bg-lime/[0.08] px-3.5 py-1.5 text-xs font-medium text-lime transition-colors hover:bg-lime hover:text-charcoal"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage(draftText);
                    }}
                    className="mt-3 flex gap-2.5"
                  >
                    <label htmlFor="crm-sms-input" className="sr-only">
                      Type simulated patient SMS
                    </label>
                    <input
                      id="crm-sms-input"
                      type="text"
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      placeholder="Type a simulated patient message…"
                      className="min-w-0 flex-1 rounded-full border border-white/15 bg-charcoal px-4 py-2.5 text-sm text-pure placeholder:text-white/40 outline-none focus:border-lime"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                    >
                      Send
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </div>
            ) : null}
          </motion.div>
        ) : null}

        {subTab === "automations" ? (
          <motion.div
            key="automations"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* 5-Node Dental Workflow Graph */}
            <div className="rounded-[24px] border border-white/10 bg-charcoal-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                    5-Node Dental Workflow Graph
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-pure">
                    Missed-Call &amp; New Patient Intake Automation
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReplayWorkflow}
                  className="inline-flex items-center gap-1.5 rounded-full border border-lime/40 bg-lime/10 px-4 py-2 text-xs font-semibold text-lime transition-colors hover:bg-lime hover:text-charcoal"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Run Workflow Pulse
                </button>
              </div>

              <div className="mt-6 grid gap-3 lg:grid-cols-5">
                {WORKFLOW_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const active = index <= activeFlowNode;
                  return (
                    <div
                      key={node.id}
                      data-workflow-node={node.id}
                      className={`relative rounded-2xl border p-4 transition-all duration-300 ${
                        active
                          ? "border-lime/50 bg-lime/[0.07]"
                          : "border-white/10 bg-charcoal opacity-60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
                            active
                              ? "bg-lime text-charcoal"
                              : "bg-white/10 text-muted-inverse"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-lime">
                          {node.metric}
                        </span>
                      </div>
                      <p className="mt-3 font-mono text-[10px] text-white/45">
                        NODE {node.step}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-pure">
                        {node.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-snug text-muted-inverse">
                        {node.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <AutomationTrace
              payload={tracePayload}
              smsText={traceSms}
              patientName={selectedLead?.name ?? "Claire Alvarez"}
              compact
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
