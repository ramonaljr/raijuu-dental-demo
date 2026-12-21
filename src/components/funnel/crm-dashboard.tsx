"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/vela-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const ODDS = [0.1, 0.35, 0.65, 0.85];

const CONFIG: CrmConfig<CrmLead> = {
  brand: "Vela",
  greetingName: "Dr. Patel",
  person: "patient",
  people: "patients",
  valueLabel: "Case value",
  monthly: [
    38000, 42000, 47000, 51000, 49000, 56000, 61000, 58000, 64000, 69000, 63000,
    41000,
  ],
  monthlyTarget: 55000,
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
  theme: {
    bg: "#ebebe4",
    card: "#ffffff",
    ink: "#0f100d",
    muted: "#5a5e59",
    line: "#dedfd6",
    a: ["#ddf247", "#0f100d"],
    b: ["#d3d5cb", "#0f100d"],
    dark: ["#0f100d", "#ffffff"],
    hi: ["#f2f9b8", "#0f100d"],
    chart: "#59610f",
    radius: 22,
    pill: 999,
    headingFont: "var(--font-sans)",
  },
  steps: [
    {
      title: "The form is finished",
      detail: "The patient picks a visit type and shares their insurance.",
    },
    {
      title: "Insurance is checked",
      detail: "The plan and the estimated cover are saved before anyone calls.",
    },
    {
      title: "A contact and a deal are created",
      detail: "The visit type, case value and estimate stay on one card.",
    },
    {
      title: "A text goes out",
      detail: "It confirms the request and offers a chair time.",
    },
    {
      title: "The chair is booked",
      detail: "The slot lands on the calendar and an intake link is sent.",
    },
  ],
  asks: [
    {
      text: "Do you take Delta Dental PPO?",
      reply: (d) =>
        `Yes, we work with Delta Dental PPO. We will check your cover for ${d.title} before the visit.`,
    },
    {
      text: "Can I come Thursday at 2 PM?",
      reply: (d) =>
        "Thursday at 2:00 PM is open. Reply YES and we will hold the chair for you.",
    },
    {
      text: "Can I pay monthly?",
      reply: (d) =>
        "Yes, you can spread the cost over 12 months. We go through the numbers before any treatment.",
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    title: lead.visitLabel,
    value: lead.caseValue,
    score: lead.score,
    stage: lead.stage,
    owner: "Front desk",
    source: lead.source,
    age: lead.createdAt,
    slot: lead.chairSlot,
    live: lead.isLiveSubmission,
    fields: [
      { label: "Insurance", value: lead.insurance },
      {
        label: "Estimated cover",
        value: `$${lead.estCoverage.toLocaleString("en-US")}`,
      },
    ],
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "patient" ? "in" : m.sender === "clinic" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    messages: [
      ...lead.messages,
      {
        id: newId(lead.id),
        sender: role === "in" ? "patient" : role === "out" ? "clinic" : "ai",
        text,
        time: "Just now",
      },
    ],
  }),
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "new-patient",
    createdAt: "Just now",
    isLiveSubmission: true,
  }),
};

export function CrmDashboard(props: CrmProps<CrmLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };
