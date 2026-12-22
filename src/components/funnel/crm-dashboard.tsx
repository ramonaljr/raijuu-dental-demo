"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  FUNNEL_INSURANCE_OPTIONS,
  type CrmLead,
} from "@/lib/vela-data";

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
  fields: [
    {
      id: "insurance",
      label: "Insurance",
      type: "choice",
      options: FUNNEL_INSURANCE_OPTIONS.map((o) => o.label),
    },
    { id: "cover", label: "Estimated cover", type: "money" },
    { id: "lastVisit", label: "Last visit", type: "date" },
    { id: "allergies", label: "Allergies", type: "text" },
    { id: "nervous", label: "Nervous patient", type: "yesno" },
  ],
  objects: [
    {
      id: "plans",
      label: "Treatment plans",
      single: "Treatment plan",
      fields: [
        { id: "name", label: "Treatment", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Drafted", "Shared", "Accepted", "In treatment", "Done"],
        },
        { id: "tooth", label: "Tooth", type: "text" },
        { id: "fee", label: "Fee", type: "money" },
        { id: "insurer", label: "Insurance pays", type: "money" },
        {
          id: "dentist",
          label: "Dentist",
          type: "choice",
          options: ["Dr. Patel", "Dr. Morales"],
        },
        { id: "start", label: "Start date", type: "date" },
      ],
    },
    {
      id: "recalls",
      label: "Recalls",
      single: "Recall",
      fields: [
        { id: "name", label: "Reason", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Due", "Reminder sent", "Booked", "Skipped"],
        },
        { id: "due", label: "Due", type: "date" },
        {
          id: "every",
          label: "Repeats",
          type: "choice",
          options: ["Every 3 months", "Every 6 months", "Every 12 months"],
        },
      ],
    },
  ],
  records: () => [
    {
      object: "plans",
      person: "Rachel Zimmerman",
      values: {
        name: "Single implant and crown",
        status: "Shared",
        tooth: "19",
        fee: 3900,
        insurer: 1500,
        dentist: "Dr. Patel",
        start: day(12),
      },
    },
    {
      object: "plans",
      person: "Camila Herrera",
      values: {
        name: "Porcelain veneers, upper six",
        status: "Accepted",
        tooth: "6 to 11",
        fee: 5800,
        insurer: 0,
        dentist: "Dr. Morales",
        start: day(5),
      },
    },
    {
      object: "plans",
      person: "Noah Lindholm",
      values: {
        name: "Clear aligners, 12 months",
        status: "Drafted",
        fee: 4200,
        insurer: 1500,
        dentist: "Dr. Patel",
      },
    },
    {
      object: "plans",
      person: "Maya Patel",
      values: {
        name: "Root canal and crown",
        status: "In treatment",
        tooth: "30",
        fee: 2100,
        insurer: 630,
        dentist: "Dr. Morales",
        start: day(-6),
      },
    },
    {
      object: "recalls",
      person: "Trevor Okafor",
      values: {
        name: "Cleaning and exam",
        status: "Due",
        due: day(3),
        every: "Every 6 months",
      },
    },
    {
      object: "recalls",
      person: "Jordan Ellis",
      values: {
        name: "Gum check",
        status: "Reminder sent",
        due: day(9),
        every: "Every 3 months",
      },
    },
    {
      object: "recalls",
      person: "Sofia Alvarez",
      values: {
        name: "Cleaning and exam",
        status: "Booked",
        due: day(1),
        every: "Every 6 months",
      },
    },
  ],
  companies: {
    fields: [
      { id: "plan", label: "Dental plan", type: "text" },
      { id: "staff", label: "Staff covered", type: "number" },
    ],
    records: () => [
      {
        name: "Lakeview Elementary",
        people: ["Rachel Zimmerman", "Sofia Alvarez"],
        values: {
          status: "Partner",
          industry: "School",
          plan: "Delta Dental PPO",
          staff: 64,
          city: "Lakeview",
        },
      },
      {
        name: "Harbor & Pine Law",
        people: ["Noah Lindholm"],
        values: {
          status: "Active",
          industry: "Law firm",
          plan: "Cigna DPPO",
          staff: 22,
          city: "Harbor East",
        },
      },
      {
        name: "Fieldstone Robotics",
        people: ["Maya Patel", "Jordan Ellis"],
        values: {
          status: "Active",
          industry: "Manufacturing",
          plan: "MetLife PDP",
          staff: 140,
          city: "Fieldstone",
        },
      },
      {
        name: "Brightwater Hotel",
        values: {
          status: "Prospect",
          industry: "Hospitality",
          staff: 85,
          city: "Brightwater",
        },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "value", op: "more", value: "3000" },
      steps: [{ type: "task", title: "Call {name} about {interest}", days: 0 }],
    },
    {
      when: { type: "stage", stage: "chair-booked" },
      steps: [{ type: "task", title: "Check {name}'s intake form", days: 1 }],
    },
    {
      when: { type: "stage", stage: "treatment-plan" },
      steps: [
        {
          type: "message",
          text: "Hi {name}, your treatment plan is ready. Reply here with any questions.",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "treatment-plan" },
        },
        { type: "task", title: "Call {name} about the plan", days: 0 },
      ],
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
    values: { insurance: lead.insurance, cover: lead.estCoverage },
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "patient" ? "in" : m.sender === "clinic" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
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
