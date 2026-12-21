"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck, LayoutDashboard } from "lucide-react";
import {
  CRM_INITIAL_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/vela-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const initialViewParam = searchParams.get("view");
  const initialVisit = searchParams.get("visit") ?? undefined;
  const initialInsurance = searchParams.get("insurance") ?? undefined;

  const [mounted, setMounted] = useState(false);
  const rawReduced = useReducedMotion();
  const reduced = mounted && Boolean(rawReduced);

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel"
  );
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    CRM_INITIAL_LEADS[0]?.id ?? null
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialViewParam === "crm") {
      setView("crm");
    }
  }, [initialViewParam]);

  function handleLeadSubmitted(newLead: CrmLead) {
    setLeads((prev) => [newLead, ...prev]);
    setSelectedLeadId(newLead.id);
    setNewBadgeCount((c) => c + 1);
  }

  function handleSlotBooked(leadId: string, slotLabel: string) {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              stage: "chair-booked",
              chairSlot: slotLabel,
              messages: [
                ...lead.messages,
                {
                  id: `${leadId}-slot-${Date.now()}`,
                  sender: "ai",
                  text: `Confirmed hold: ${slotLabel}. Reply YES to lock in your chair and receive your 60-sec intake link.`,
                  time: "Just now",
                },
              ],
            }
          : lead
      )
    );
  }

  function handleInspectCrm(leadId?: string) {
    if (leadId) setSelectedLeadId(leadId);
    setNewBadgeCount(0);
    setView("crm");
  }

  function handleSwitchView(nextView: WorkspaceView) {
    setView(nextView);
    if (nextView === "crm") {
      setNewBadgeCount(0);
    }
  }

  function handleAdvanceStage(leadId: string) {
    const order = CRM_STAGES.map((s) => s.id);
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const idx = order.indexOf(lead.stage);
        const nextStage = order[Math.min(order.length - 1, idx + 1)];
        return { ...lead, stage: nextStage };
      })
    );
  }

  function handleSimulateLead(lead: CrmLead) {
    setLeads((prev) => [lead, ...prev]);
  }

  function handleAutoPromoteLead(leadId: string, nextStage: CrmStageId) {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId && lead.stage === "new-patient"
          ? { ...lead, stage: nextStage }
          : lead
      )
    );
  }

  function handleAppendMessage(
    leadId: string,
    sender: "patient" | "clinic" | "ai",
    text: string
  ) {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              messages: [
                ...lead.messages,
                {
                  id: `${leadId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  sender,
                  text,
                  time: "Just now",
                },
              ],
            }
          : lead
      )
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      {/* Intro + Spring layoutId Perspective Switcher */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
            End-to-End Conversion &amp; Retention Engine
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-[1.04] tracking-tight text-pure sm:text-5xl">
            Patient Booking Funnel{" "}
            <span className="italic text-lime">&amp; Dental GHL CRM.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-inverse sm:text-base">
            Submit a new patient intake on the left—or switch straight to the
            live command center to watch insurance pre-checks, chair holds, and
            missed-call SMS replies fire in real time.
          </p>
        </div>

        {/* Perspective Switcher */}
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-full rounded-full border border-white/15 bg-charcoal-card p-1.5 sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "funnel"}
            onClick={() => handleSwitchView("funnel")}
            className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
              view === "funnel"
                ? "text-charcoal"
                : "text-muted-inverse hover:text-pure"
            }`}
          >
            {view === "funnel" ? (
              <motion.span
                layoutId="vela-workspace-tab"
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 360, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-lime"
              />
            ) : null}
            <CalendarCheck className="relative z-10 h-4 w-4" aria-hidden="true" />
            <span className="relative z-10 whitespace-nowrap">
              Patient Booking Funnel
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={view === "crm"}
            onClick={() => handleSwitchView("crm")}
            className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
              view === "crm"
                ? "text-charcoal"
                : "text-muted-inverse hover:text-pure"
            }`}
          >
            {view === "crm" ? (
              <motion.span
                layoutId="vela-workspace-tab"
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 360, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-lime"
              />
            ) : null}
            <LayoutDashboard className="relative z-10 h-4 w-4" aria-hidden="true" />
            <span className="relative z-10 whitespace-nowrap">
              Dental GHL CRM
            </span>
            {newBadgeCount > 0 ? (
              <span className="relative z-10 ml-0.5 rounded-full bg-charcoal px-2 py-0.5 font-mono text-[10px] font-bold text-lime">
                +{newBadgeCount} New
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "funnel" ? (
          <motion.div
            key="view-funnel"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <FunnelFlow
              initialVisit={initialVisit}
              initialInsurance={initialInsurance}
              onLeadSubmitted={handleLeadSubmitted}
              onSlotBooked={handleSlotBooked}
              onInspectCrm={handleInspectCrm}
            />
          </motion.div>
        ) : (
          <motion.div
            key="view-crm"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <CrmDashboard
              leads={leads}
              selectedLeadId={selectedLeadId}
              onSelectLead={setSelectedLeadId}
              onAdvanceStage={handleAdvanceStage}
              onSimulateLead={handleSimulateLead}
              onAutoPromoteLead={handleAutoPromoteLead}
              onAppendMessage={handleAppendMessage}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
