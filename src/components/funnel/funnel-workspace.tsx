"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, LayoutDashboard } from "lucide-react";
import { CRM_INITIAL_LEADS } from "@/lib/vela-data";
import { FunnelFlow, type BookedSlotPayload } from "@/components/funnel/funnel-flow";
import {
  CRM_LOOK,
  CrmDashboard,
  type DentalFunnelLead,
} from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";
import {
  EmbedModeBridge,
  attributionTags,
  attributionValues,
  captureUtmAttribution,
  formatAttributionSource,
  readUtmAttribution,
  useEmbedMode,
} from "@/components/crm/funnel";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const initialViewParam = searchParams.get("view");
  const initialVisit = searchParams.get("visit") ?? undefined;
  const initialInsurance = searchParams.get("insurance") ?? undefined;
  const embed = useEmbedMode();

  const [mounted, setMounted] = useState(false);
  const rawReduced = useReducedMotion();
  const reduced = mounted && Boolean(rawReduced);

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel",
  );
  const [leads, setLeads] = useState<DentalFunnelLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    CRM_INITIAL_LEADS[0]?.id ?? null,
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    setMounted(true);
    captureUtmAttribution();
  }, []);

  useEffect(() => {
    if (embed) {
      setView("funnel");
      return;
    }
    if (initialViewParam === "crm") {
      setView("crm");
    }
  }, [embed, initialViewParam]);

  function handleLeadSubmitted(newLead: DentalFunnelLead) {
    const utm = readUtmAttribution();
    const utmVals = attributionValues(utm);
    const source = formatAttributionSource(newLead.source, utm);
    const tags = Array.from(
      new Set([...(newLead.tags ?? []), ...attributionTags(utm)]),
    );
    const enrichedLead: DentalFunnelLead = {
      ...newLead,
      source,
      tags,
      utmValues: utmVals,
    };

    setLeads((prev) => [enrichedLead, ...prev]);
    setSelectedLeadId(enrichedLead.id);
    setNewBadgeCount((c) => c + 1);

    void ingestLiveLead(
      {
        id: enrichedLead.id,
        name: enrichedLead.name,
        email: enrichedLead.email,
        phone: enrichedLead.phone,
        title: enrichedLead.visitLabel,
        value: enrichedLead.caseValue,
        score: enrichedLead.score,
        stage: enrichedLead.stage,
        source: enrichedLead.source,
        age: enrichedLead.createdAt,
        tags,
        values: {
          insurance: enrichedLead.insurance,
          cover: enrichedLead.estCoverage,
          annualMaxLeft: Math.max(0, 1500 - enrichedLead.estCoverage),
          paymentPlan:
            enrichedLead.caseValue - enrichedLead.estCoverage > 500
              ? "12-Mo Monthly"
              : "Pending",
          ...utmVals,
        },
        messages: enrichedLead.messages.map((m) => ({
          id: m.id,
          role: m.sender === "patient" ? "in" : m.sender === "clinic" ? "out" : "auto",
          text: m.text,
          time: m.time,
        })),
        ...(enrichedLead.chairSlot ? { slot: enrichedLead.chairSlot } : {}),
        live: true,
      },
      CRM_LOOK.basePath,
    );
  }

  function handleSlotBooked(
    leadId: string,
    slotOrLabel: BookedSlotPayload | string,
  ) {
    const slot: BookedSlotPayload =
      typeof slotOrLabel === "string"
        ? {
            label: slotOrLabel,
            start: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            end: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
          }
        : slotOrLabel;

    let updatedLead: DentalFunnelLead | undefined;
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const next: DentalFunnelLead = {
          ...lead,
          stage: "chair-booked",
          chairSlot: slot.label,
          bookedSlotStart: slot.start,
          bookedSlotEnd: slot.end,
          ...(slot.resource ? { bookedResource: slot.resource } : {}),
          messages: [
            ...lead.messages,
            {
              id: `${leadId}-slot-${Date.now()}`,
              sender: "ai",
              text: `Confirmed hold: ${slot.label}. Reply YES to lock in your chair and receive your 60-sec intake link.`,
              time: "Just now",
            },
          ],
        };
        updatedLead = next;
        return next;
      }),
    );

    const target = updatedLead ?? leads.find((l) => l.id === leadId);
    const planId = `rec-funnel-plans-${leadId}-0`;
    const recallId = `rec-funnel-recalls-${leadId}-0`;
    const dentist =
      slot.resource && /morales/i.test(slot.resource)
        ? "Dr. Morales"
        : slot.resource && /hygien/i.test(slot.resource)
          ? "Hygienist"
          : "Dr. Patel";

    void ingestLiveLead(
      {
        id: leadId,
        ...(target
          ? {
              name: target.name,
              email: target.email,
              phone: target.phone,
              title: target.visitLabel,
              value: target.caseValue,
              score: target.score,
              source: target.source,
            }
          : {}),
        stage: "chair-booked",
        slot: slot.label,
        live: true,
      },
      CRM_LOOK.basePath,
      {
        update: true,
        event: {
          id: `evt-funnel-${leadId}`,
          title: `${target?.visitLabel ?? "Dental Visit"} · ${target?.name ?? "Patient"}`,
          start: slot.start,
          end: slot.end,
          dealId: leadId,
          recordId: planId,
          objectId: "plans",
          resource: slot.resource || dentist,
          status: "confirmed",
          notes: `Booked via Patient Booking Funnel (${slot.label})`,
        },
        records: target
          ? [
              {
                id: planId,
                object: "plans",
                dealId: leadId,
                values: {
                  name: target.visitLabel,
                  status: "Shared",
                  fee: target.caseValue,
                  insurer: target.estCoverage,
                  dentist,
                  start: slot.start.slice(0, 10),
                },
              },
              {
                id: recallId,
                object: "recalls",
                dealId: leadId,
                relations: { plan: planId },
                values: {
                  name: `Follow-up: ${target.visitLabel}`,
                  status: "Booked",
                  due: slot.start.slice(0, 10),
                  every: "Every 6 months",
                  plan: planId,
                },
              },
            ]
          : undefined,
      },
    );
  }

  function handleInspectCrm(leadId?: string) {
    if (embed) return;
    if (leadId) setSelectedLeadId(leadId);
    setNewBadgeCount(0);
    setView("crm");
  }

  function handleSwitchView(nextView: WorkspaceView) {
    if (embed) return;
    setView(nextView);
    if (nextView === "crm") {
      setNewBadgeCount(0);
    }
  }

  const isFunnel = embed || view === "funnel";

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      <EmbedModeBridge />
      {/* Intro + Spring layoutId Perspective Switcher */}
      <div
        data-funnel-chrome
        className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
      >
        <div data-hide-in-crm className="max-w-2xl">
          <h1 className="mt-2 font-medium tracking-[-0.035em] text-4xl leading-[1.04] text-pure sm:text-5xl">
            Book a visit, then see it in the CRM.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-inverse sm:text-base">
            Fill in the form as a new patient. Your request shows up in the
            Dental CRM tab.
          </p>
        </div>

        {/* Perspective Switcher */}
        {!embed ? (
          <div
            role="tablist"
            aria-label="Perspective switcher"
            className="inline-flex w-full rounded-full border border-white/15 bg-charcoal-card p-1.5 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isFunnel}
              onClick={() => handleSwitchView("funnel")}
              className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 sm:px-5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
                isFunnel
                  ? "text-charcoal"
                  : "text-muted-inverse hover:text-pure"
              }`}
            >
              {isFunnel ? (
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
              <CalendarCheck
                className="relative z-10 h-4 w-4 max-sm:hidden"
                aria-hidden="true"
              />
              <span className="relative z-10 whitespace-nowrap">
                Patient Booking Funnel
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isFunnel}
              onClick={() => handleSwitchView("crm")}
              className={`relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-3 py-2.5 sm:px-5 text-xs font-semibold transition-colors sm:flex-none sm:text-sm ${
                !isFunnel
                  ? "text-charcoal"
                  : "text-muted-inverse hover:text-pure"
              }`}
            >
              {!isFunnel ? (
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
              <LayoutDashboard
                className="relative z-10 h-4 w-4 max-sm:hidden"
                aria-hidden="true"
              />
              <span className="relative z-10 whitespace-nowrap">Dental CRM</span>
              {newBadgeCount > 0 ? (
                <span className="relative z-10 ml-0.5 rounded-full bg-charcoal px-2 py-0.5 font-mono text-[12px] font-bold text-lime">
                  +{newBadgeCount} New
                </span>
              ) : null}
            </button>
          </div>
        ) : null}
      </div>

      {/* Keep FunnelFlow always mounted so switching tabs never resets answers */}
      <div className={isFunnel ? "block" : "hidden"}>
        <FunnelFlow
          initialVisit={initialVisit}
          initialInsurance={initialInsurance}
          onLeadSubmitted={handleLeadSubmitted}
          onSlotBooked={handleSlotBooked}
          onInspectCrm={handleInspectCrm}
        />
      </div>

      {!embed && !isFunnel ? (
        <motion.div
          key="view-crm"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <CrmDashboard
            leads={leads}
            focusedLeadId={selectedLeadId}
            onOpenFunnel={() => handleSwitchView("funnel")}
          />
        </motion.div>
      ) : null}
    </div>
  );
}
