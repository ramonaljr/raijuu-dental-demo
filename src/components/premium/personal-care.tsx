"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ClipboardList,
  HeartHandshake,
  Scale,
  Users,
} from "lucide-react";
import { CLINIC_DOCTORS } from "@/lib/vela-data";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

const PERSONAL_CARDS = [
  {
    num: "01",
    title: "A Welcoming Team",
    description:
      "We aim to make every patient feel heard, unhurried, and genuinely respected.",
    icon: Users,
    tone: "dark" as const,
  },
  {
    num: "02",
    title: "Individual Treatment Plans",
    description:
      "Care recommendations based strictly on your oral health, goals, and timeline.",
    icon: ClipboardList,
    tone: "pearl" as const,
  },
  {
    num: "03",
    title: "Comfort-Led Visits",
    description:
      "We check in often, explain each gentle step, and invite questions anytime.",
    icon: HeartHandshake,
    tone: "pearl" as const,
  },
  {
    num: "04",
    title: "Honest Guidance",
    description:
      "Understand the benefits, alternatives, and written PPO costs before deciding.",
    icon: Scale,
    tone: "pearl" as const,
  },
];

export function PersonalCare() {
  const reducedMotion = useSafeReducedMotion();

  return (
    <section
      id="why-choose"
      aria-labelledby="personal-care-heading"
      className="scroll-mt-20 bg-pure py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Heading + CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-muted-ink">
              <span
                className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                aria-hidden="true"
              />
              Why Patients Choose Us
            </span>

            <h2
              id="personal-care-heading"
              className="mt-4 max-w-sm text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
            >
              Dental Care That Feels Personal.
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              From your first 3D scan through routine recall visits, you see
              familiar clinicians who know your history and comfort preferences.
            </p>

            <div className="mt-7">
              <Link
                href="/funnel"
                className="group inline-flex items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure transition-colors hover:bg-ink/90"
              >
                <span>Book an Appointment</span>
                <AsteriskBadge
                  tone="lime"
                  size="sm"
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right 2×2 Personal Care Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PERSONAL_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isDark = card.tone === "dark";

              return (
                <motion.article
                  key={card.num}
                  initial={
                    reducedMotion ? false : { opacity: 0, filter: "blur(6px)" }
                  }
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  onPointerMove={(e) => {
                    const box = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${e.clientX - box.left}px`,
                    );
                    e.currentTarget.style.setProperty(
                      "--my",
                      `${e.clientY - box.top}px`,
                    );
                  }}
                  className={`group/card relative isolate flex min-h-[195px] flex-col overflow-hidden justify-between rounded-[24px] p-6 transition-shadow duration-300 ${
                    isDark
                      ? "bg-charcoal text-pure shadow-[0_20px_48px_-24px_rgba(15,16,13,0.45)]"
                      : "border border-line bg-pearl/70 text-ink hover:border-line-strong hover:bg-pure"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 ${
                      isDark
                        ? "bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgba(221,242,71,0.22),transparent)]"
                        : "bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgba(221,242,71,0.55),transparent)]"
                    }`}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex transition-transform duration-500 group-hover/card:-rotate-12 group-hover/card:scale-110 h-10 w-10 items-center justify-center rounded-full bg-lime text-charcoal"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span
                      className={`font-mono text-xs font-medium ${
                        isDark ? "text-white/50" : "text-muted-ink/70"
                      }`}
                    >
                      {card.num}
                    </span>
                  </div>

                  <div className="mt-9">
                    <h3
                      className={`text-lg font-semibold tracking-[-0.02em] ${
                        isDark ? "text-pure" : "text-ink"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-[13.5px] leading-relaxed ${
                        isDark ? "text-white/70" : "text-muted-ink"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Subtle Doctor Credentials Bar */}
        <div className="mt-10 grid gap-4 border-t border-line pt-8 md:grid-cols-2">
          {CLINIC_DOCTORS.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col gap-4 rounded-[22px] border border-line bg-pearl/55 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="h-16 w-16 shrink-0 rounded-full object-cover object-top ring-2 ring-pure sm:h-18 sm:w-18"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-ink">
                    {doc.name}
                  </h3>
                  <span className="rounded-full bg-pure px-2.5 py-0.5 font-mono text-[12px] font-medium text-charcoal ring-1 ring-line">
                    {doc.credentials}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-ink">
                  {doc.role} · {doc.education}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {doc.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full bg-pure px-2.5 py-0.5 text-[12px] font-medium text-ink"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
