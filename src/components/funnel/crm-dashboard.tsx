"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { addRecord, day, setRecord, uid } from "@/components/crm/store";
import {
  formatMoney,
  type CrmConfig,
  type CrmProps,
  type StageKind,
} from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  FUNNEL_INSURANCE_OPTIONS,
  type CrmLead,
  type CrmStageId,
} from "@/lib/vela-data";

const STAGE_META: Record<CrmStageId, { odds: number; kind: StageKind }> = {
  "new-patient": { odds: 0.1, kind: "open" },
  "insurance-checked": { odds: 0.35, kind: "open" },
  "chair-booked": { odds: 0.65, kind: "open" },
  "treatment-plan": { odds: 0.85, kind: "open" },
  accepted: { odds: 1, kind: "won" },
  "no-show-lost": { odds: 0, kind: "lost" },
};

const slotAt = (offsetDays: number, hour: number, minute = 0) =>
  `${day(offsetDays)}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

function addMonthsIso(baseDate: string | undefined, months: number): string {
  const base =
    baseDate && /^\d{4}-\d{2}-\d{2}/.test(baseDate)
      ? new Date(`${baseDate.slice(0, 10)}T12:00:00`)
      : new Date();
  if (Number.isNaN(base.getTime())) return day(months * 30);
  base.setMonth(base.getMonth() + months);
  return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`;
}

function monthsFromInterval(every: unknown): number {
  const s = String(every ?? "");
  if (/3\s*month/i.test(s)) return 3;
  if (/12\s*month/i.test(s)) return 12;
  return 6;
}

const PATIENT_DEFAULTS: Record<
  string,
  {
    memberId: string;
    groupNumber: string;
    annualMaxLeft: number;
    eligibilityVerified?: string;
    paymentPlan: string;
    nervous?: boolean;
  }
> = {
  "lead-impl-1": {
    memberId: "DD-8492014",
    groupNumber: "GRP-4410",
    annualMaxLeft: 1500,
    eligibilityVerified: day(-3),
    paymentPlan: "12-Mo Monthly",
  },
  "lead-ven-2": {
    memberId: "SELF-PAY",
    groupNumber: "—",
    annualMaxLeft: 0,
    paymentPlan: "CareCredit",
    nervous: true,
  },
  "lead-ali-3": {
    memberId: "CG-2938471",
    groupNumber: "HPL-208",
    annualMaxLeft: 1500,
    eligibilityVerified: day(-1),
    paymentPlan: "12-Mo Monthly",
  },
  "lead-imp-4": {
    memberId: "DD-5519283",
    groupNumber: "GRP-1192",
    annualMaxLeft: 2000,
    eligibilityVerified: day(-5),
    paymentPlan: "Pending",
  },
  "lead-emg-5": {
    memberId: "PPO-773104",
    groupNumber: "FSR-990",
    annualMaxLeft: 870,
    eligibilityVerified: day(0),
    paymentPlan: "Paid in full",
    nervous: true,
  },
  "lead-exm-6": {
    memberId: "SELF-PAY",
    groupNumber: "—",
    annualMaxLeft: 0,
    paymentPlan: "Paid in full",
  },
  "lead-exm-7": {
    memberId: "DD-6640129",
    groupNumber: "GRP-4410",
    annualMaxLeft: 1750,
    eligibilityVerified: day(-2),
    paymentPlan: "Pending",
  },
};

function pickDentistFromResource(resource?: string): "Dr. Patel" | "Dr. Morales" | "Hygienist" {
  if (!resource) return "Dr. Patel";
  if (/morales/i.test(resource)) return "Dr. Morales";
  if (/hygien/i.test(resource)) return "Hygienist";
  return "Dr. Patel";
}

function deterministicDentalSlotRange(lead: CrmLead & { bookedSlotStart?: string; bookedSlotEnd?: string }) {
  if (lead.bookedSlotStart && lead.bookedSlotEnd) {
    return { start: lead.bookedSlotStart, end: lead.bookedSlotEnd };
  }
  const base = new Date(`${day(1)}T10:00:00`);
  const end = new Date(base.getTime() + 60 * 60 * 1000);
  return { start: base.toISOString(), end: end.toISOString() };
}

export type DentalFunnelLead = CrmLead & {
  bookedSlotStart?: string;
  bookedSlotEnd?: string;
  bookedResource?: string;
  utmValues?: Record<string, string>;
  tags?: string[];
};

const CONFIG: CrmConfig<DentalFunnelLead> = {
  brand: "Vela",
  basePath: "/dental-demo",
  greetingName: "Dr. Patel",
  person: "patient",
  people: "patients",
  valueLabel: "Case value",
  monthly: [
    38000, 42000, 47000, 51000, 49000, 56000, 61000, 58000, 64000, 69000, 63000,
    41000,
  ],
  monthlyTarget: 55000,
  stages: CRM_STAGES.map((s) => ({
    id: s.id,
    label: s.label,
    odds: STAGE_META[s.id].odds,
    kind: STAGE_META[s.id].kind,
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
      reply: () =>
        "Thursday at 2:00 PM is open. Reply YES and we will hold the chair for you.",
    },
    {
      text: "Can I pay monthly?",
      reply: () =>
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
    { id: "memberId", label: "Member ID", type: "text" },
    { id: "groupNumber", label: "Group #", type: "text" },
    { id: "annualMaxLeft", label: "Annual Max Left", type: "money" },
    { id: "eligibilityVerified", label: "Eligibility Verified", type: "date" },
    {
      id: "paymentPlan",
      label: "Payment Plan",
      type: "choice",
      options: ["Paid in full", "12-Mo Monthly", "CareCredit", "Pending"],
    },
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
          id: "copay",
          label: "Patient Co-Pay",
          type: "formula",
          formula: (row, state) => {
            const fee = Number(row.fee ?? 0);
            const insurer = Number(row.insurer ?? 0);
            return formatMoney(
              Math.max(0, fee - insurer),
              state.settings?.currency ?? "USD",
            );
          },
        },
        {
          id: "dentist",
          label: "Dentist",
          type: "choice",
          options: ["Dr. Patel", "Dr. Morales", "Hygienist"],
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
          options: ["Due", "Reminder sent", "Booked", "Done", "Skipped"],
        },
        { id: "due", label: "Due", type: "date" },
        {
          id: "every",
          label: "Repeats",
          type: "choice",
          options: ["Every 3 months", "Every 6 months", "Every 12 months"],
        },
        {
          id: "plan",
          label: "Treatment plan",
          type: "relation",
          targetObject: "plans",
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
    {
      object: "recalls",
      person: "Rachel Zimmerman",
      values: {
        name: "Post-implant check & hygiene",
        status: "Due",
        due: day(14),
        every: "Every 6 months",
        plan: "rec-0",
      },
    },
  ],
  calendarResource: {
    label: "Dentist",
    field: "dentist",
    objectId: "plans",
    options: ["Dr. Patel", "Dr. Morales", "Hygienist"],
  },
  events: [
    {
      title: "Implant CBCT Review — Rachel Zimmerman",
      start: slotAt(1, 9, 0),
      end: slotAt(1, 10, 0),
      resource: "Dr. Patel",
      status: "confirmed",
      notes: "Guided placement walkthrough & co-pay review.",
    },
    {
      title: "Porcelain Veneers Consult — Camila Herrera",
      start: slotAt(2, 14, 0),
      end: slotAt(2, 15, 0),
      resource: "Dr. Morales",
      status: "confirmed",
      notes: "Shade match in natural light; comfort headphones requested.",
    },
    {
      title: "Cleaning & 3D Scan — Sofia Alvarez",
      start: slotAt(1, 11, 0),
      end: slotAt(1, 11, 50),
      resource: "Hygienist",
      status: "confirmed",
      notes: "6-month preventive recall and warm-water cleaning.",
    },
    {
      title: "Clear Aligners Scan — Noah Lindholm",
      start: slotAt(3, 10, 30),
      end: slotAt(3, 11, 30),
      resource: "Dr. Patel",
      status: "tentative",
      notes: "Capture full arch scan for 12-month aligner staging.",
    },
  ],
  recordActions: [
    {
      id: "complete-next-recall",
      label: "Complete & Schedule Next Recall",
      objectId: "recalls",
      icon: "calendar-plus",
      run: (record, state) => {
        const months = monthsFromInterval(record.values.every);
        const nextDue = addMonthsIso(
          typeof record.values.due === "string" ? record.values.due : undefined,
          months,
        );
        const updated = setRecord(
          state,
          record.id,
          (r) => ({ ...r, values: { ...r.values, status: "Done" } }),
          { rules: false },
        );
        return addRecord(
          updated,
          {
            id: uid("rec"),
            object: "recalls",
            dealId: record.dealId,
            ...(record.relations ? { relations: { ...record.relations } } : {}),
            values: {
              name: record.values.name ?? "Cleaning and exam",
              status: "Due",
              due: nextDue,
              every: record.values.every ?? `Every ${months} months`,
              ...(record.values.plan ? { plan: record.values.plan } : {}),
            },
          },
          { rules: false },
        );
      },
    },
  ],
  templates: [
    {
      name: "Insurance Verified",
      channel: "email",
      body: "Hi {name}, great news — we verified your dental benefits for {interest}. Your estimated case value is {value} and we will review your exact annual max and co-pay before any treatment starts.",
    },
    {
      name: "Treatment Plan Breakdown",
      channel: "email",
      body: "Hi {name}, your personalized Vela treatment plan for {interest} ({value}) is ready, showing insurance coverage, your patient co-pay, and 12-month financing options. Reply anytime with questions.",
    },
    {
      name: "6-Month Recall",
      channel: "sms",
      body: "Hi {name}, it is time for your 6-month cleaning and gentle checkup at Vela Dental Studio! Reply YES and we will share open morning or afternoon times.",
    },
    {
      name: "Chair Confirmation",
      channel: "sms",
      body: "Reminder from Vela Dental Studio: hi {name}, your chair is reserved tomorrow. Reply C to confirm or text us here if you need to reschedule.",
    },
  ],
  savedViews: [
    {
      scope: "deals",
      name: "High-Value Cases",
      mode: "table",
      filters: [{ field: "value", op: "more", value: "3000" }],
      filterLogic: "and",
      sort: { field: "value", desc: true },
      hidden: [],
    },
    {
      scope: "deals",
      name: "Nervous Patients",
      mode: "table",
      filters: [{ field: "nervous", op: "is", value: "true" }],
      filterLogic: "and",
      sort: null,
      hidden: [],
    },
    {
      scope: "recalls",
      name: "Due Recalls",
      mode: "table",
      filters: [{ field: "status", op: "is", value: "Due" }],
      filterLogic: "and",
      sort: { field: "due", desc: false },
      hidden: [],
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
      when: { type: "stage", stage: "chair-booked" },
      steps: [
        { type: "wait", amount: 24, unit: "hours" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "chair-booked" },
        },
        {
          type: "message",
          channel: "sms",
          text: "Hi {name}, quick 24-hour reminder for your Vela Dental chair appointment. Reply YES to confirm or let us know if you need to reschedule.",
        },
      ],
    },
    {
      when: { type: "stage", stage: "treatment-plan" },
      steps: [
        {
          type: "message",
          channel: "email",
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
    {
      when: { type: "dateDue", scope: "recalls", dateField: "due", offsetDays: -7 },
      if: { field: "status", op: "is", value: "Due" },
      steps: [
        {
          type: "task",
          title: "Send upcoming recall reminder for {name}",
          days: 0,
        },
      ],
    },
  ],
  toDeal: (lead) => {
    const extra = PATIENT_DEFAULTS[lead.id];
    return {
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
      ...(lead.tags?.length ? { tags: lead.tags } : {}),
      values: {
        insurance: lead.insurance,
        cover: lead.estCoverage,
        ...(extra
          ? {
              memberId: extra.memberId,
              groupNumber: extra.groupNumber,
              annualMaxLeft: extra.annualMaxLeft,
              paymentPlan: extra.paymentPlan,
              ...(extra.eligibilityVerified
                ? { eligibilityVerified: extra.eligibilityVerified }
                : {}),
              ...(extra.nervous !== undefined ? { nervous: extra.nervous } : {}),
            }
          : {
              paymentPlan: "Pending",
            }),
      },
      messages: lead.messages.map((m) => ({
        id: m.id,
        role:
          m.sender === "patient" ? "in" : m.sender === "clinic" ? "out" : "auto",
        text: m.text,
        time: m.time,
      })),
    };
  },
  onFunnelLead: (lead, deal) => {
    const ext = lead as DentalFunnelLead;
    const utmValues = ext.utmValues ?? {};
    const values: Record<string, string | number | boolean> = {
      insurance: lead.insurance,
      cover: lead.estCoverage,
      annualMaxLeft: Math.max(0, 1500 - lead.estCoverage),
      paymentPlan: lead.caseValue - lead.estCoverage > 500 ? "12-Mo Monthly" : "Pending",
      ...utmValues,
    };

    const planId = `rec-funnel-plans-${deal.id}-0`;
    const recallId = `rec-funnel-recalls-${deal.id}-0`;
    const hasSlot = Boolean(lead.chairSlot || ext.bookedSlotStart);
    const dentist = pickDentistFromResource(ext.bookedResource);
    const range = hasSlot ? deterministicDentalSlotRange(ext) : undefined;
    const startDate = range ? range.start.slice(0, 10) : day(7);

    const records = [
      {
        id: planId,
        object: "plans",
        values: {
          name: lead.visitLabel,
          status: hasSlot ? "Shared" : "Drafted",
          fee: lead.caseValue,
          insurer: lead.estCoverage,
          dentist,
          start: startDate,
        },
      },
      {
        id: recallId,
        object: "recalls",
        relations: { plan: planId },
        values: {
          name: `Follow-up: ${lead.visitLabel}`,
          status: hasSlot ? "Booked" : "Due",
          due: addMonthsIso(startDate, 6),
          every: "Every 6 months",
          plan: planId,
        },
      },
    ];

    const event =
      hasSlot && range
        ? {
            id: `evt-funnel-${deal.id}`,
            title: `${lead.visitLabel} · ${lead.name}`,
            start: range.start,
            end: range.end,
            dealId: deal.id,
            recordId: planId,
            objectId: "plans",
            resource: ext.bookedResource || dentist,
            status: "confirmed" as const,
            notes: lead.chairSlot
              ? `Booked via Patient Booking Funnel (${lead.chairSlot})`
              : "Booked via Patient Booking Funnel",
          }
        : undefined;

    return { values, records, ...(event ? { event } : {}) };
  },
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "new-patient",
    createdAt: "Just now",
    isLiveSubmission: true,
  }),
};

export function CrmDashboard(props: CrmProps<DentalFunnelLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Vela",
  basePath: CONFIG.basePath,
};
