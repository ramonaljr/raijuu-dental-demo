"use client";

import { usePathname } from "next/navigation";
import {
  DemoChatbot,
  type DemoChatbotConfig,
} from "@/components/crm/chatbot";

const FUNNEL = { label: "Book a visit", href: "/funnel" };

const CONFIG: DemoChatbotConfig = {
  brand: "Vela Dental",
  basePath: "/dental-demo",
  assistantName: "Aria",
  roleLabel: "Dental AI",
  launcherLabel: "Ask Aria",
  headline: "Questions about your visit?",
  greeting:
    "I'm Aria, Vela Dental's front-desk guide. Ask about pricing, insurance, new-patient visits or same-day emergency care.",
  placeholder: "Ask about visits, insurance or pricing…",
  accent: "#59610f",
  launcherBg: "#0f100d",
  funnelCta: FUNNEL,
  suggestions: [
    {
      prompt: "Do you take my PPO insurance?",
      reply:
        "We work with most major dental PPO plans and give you a written, itemized coverage breakdown the same day. Routine exams and cleanings are often covered at 100%, so a new-patient exam can start at $0 with a PPO. Without insurance it's from $149.",
      followUps: ["What does whitening cost?", "How do I book a new-patient visit?"],
      action: FUNNEL,
    },
    {
      prompt: "I have a toothache. Can I be seen today?",
      reply:
        "Yes, we hold urgent-care chairs open every weekday for pain, chipped teeth, lost crowns or swelling. A problem exam with a targeted X-ray starts at $129 and you get upfront pricing before any treatment. If you're calling after hours, text us and we'll hold the first morning chair.",
      followUps: ["What are your hours?", "Can I talk to a person?"],
      action: { label: "Request same-day care", href: "/funnel" },
    },
    {
      prompt: "How much do clear aligners cost?",
      reply:
        "Clear aligners start from $3,800, or about $158 a month at 0% APR over 12 months. Many PPO plans add $1,000–$2,000 of orthodontic benefit. A free 3D scan previews your finished smile before you commit.",
      followUps: ["Do you take my PPO insurance?", "How do I book a new-patient visit?"],
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: ["price", "pricing", "cost", "how much", "quote", "estimate", "fee", "financing", "payment plan", "monthly", "afford", "cheap", "whitening", "veneers", "implant", "implants"],
      reply:
        "Starting prices: exam and 3D scan from $149 (or $0 with PPO), in-office whitening from $495, clear aligners from $3,800 ($158/mo at 0% APR), porcelain veneers from $1,450 per tooth and dental implants from $3,400 complete. You'll always see written pricing before treatment.",
      followUps: ["Do you take my PPO insurance?", "I have a toothache. Can I be seen today?"],
      action: FUNNEL,
    },
    {
      id: "services",
      keywords: ["services", "cleaning", "exam", "checkup", "check-up", "cosmetic", "preventive", "aligners", "invisalign", "braces", "smile", "teeth", "what do you offer", "x-ray", "scan"],
      reply:
        "Vela covers preventive care (exam, cleaning and 3D scan), cosmetic work (whitening, clear aligners, porcelain veneers), implants and same-day emergency care. Every first visit includes a calm walkthrough of your 3D scan and a written plan.",
      followUps: ["How much do services cost?", "How do I book a new-patient visit?"],
    },
    {
      id: "booking",
      keywords: ["book", "appointment", "schedule", "new patient", "new-patient", "availability", "available", "opening", "openings", "reserve", "consult", "consultation", "first visit", "accepting"],
      reply:
        "We're accepting new patients. Pick a visit type and share your insurance in about 90 seconds, and our coordinator confirms a time by text. Saturday mornings and early weekday slots fill first.",
      followUps: ["What are your hours?", "Do you take my PPO insurance?"],
      action: { label: "Book a new-patient visit", href: "/funnel" },
    },
    {
      id: "location",
      keywords: ["location", "where", "address", "directions", "hours", "open", "close", "saturday", "parking", "brookdale", "austin", "near me", "office"],
      reply:
        "You'll find us at 4208 Brookdale Blvd, Suite 210, Austin, TX 78756. Hours are Mon–Fri 8 AM–6 PM and Sat 9 AM–2 PM.",
      followUps: ["How do I book a new-patient visit?", "Can I talk to a person?"],
    },
    {
      id: "faq-insurance-emergency",
      keywords: ["insurance", "ppo", "delta", "cigna", "aetna", "coverage", "covered", "deductible", "benefits", "out of network", "emergency", "toothache", "pain", "chipped", "broken", "swelling", "urgent", "crown", "same day", "same-day"],
      reply:
        "We accept most major dental PPO plans and give you a written coverage breakdown the same day. For emergencies like pain, a chipped tooth, a lost crown or swelling, we keep same-day chairs open on weekdays, and a problem exam starts at $129. If you have trouble breathing or facial swelling that affects swallowing, go to the ER or call 911.",
      followUps: ["Book a new-patient visit", "What are your hours?"],
      action: { label: "Request same-day care", href: "/funnel" },
    },
    {
      id: "human",
      keywords: ["human", "person", "agent", "receptionist", "representative", "call", "phone", "talk", "speak", "contact", "email", "text", "someone", "front desk"],
      reply:
        "Our front desk is happy to help. Call (512) 555-0143 during office hours, or email care@veladental-demo.example. Or share a few details in the booking form and the coordinator texts you back.",
      followUps: ["What are your hours?", "Do you take my PPO insurance?"],
      action: { label: "Request a callback", href: "/funnel" },
    },
  ],
  fallbackReply:
    "I can help with pricing, PPO insurance, new-patient visits, same-day emergencies and our hours. Try one of the questions below, or call the front desk at (512) 555-0143.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={CONFIG} pathname={pathname} />;
}
