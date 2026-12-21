"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  MessageSquare,
  ScanLine,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { MEDIA } from "@/lib/vela-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const EXPERIENCE_CARDS = [
  {
    num: "01",
    title: "Care That Fits You",
    description:
      "Recommendations shaped around your needs, priorities, and comfort level.",
    icon: UserCheck,
    tone: "light" as const,
  },
  {
    num: "02",
    title: "Clear Communication",
    description:
      "We explain treatment options, PPO coverage, and next steps in plain language.",
    icon: MessageSquare,
    tone: "light" as const,
  },
  {
    num: "03",
    title: "Modern Techniques",
    description:
      "Thoughtful use of radiation-free 3D scans and contemporary gentle dental tools.",
    icon: ScanLine,
    tone: "light" as const,
  },
  {
    num: "04",
    title: "Prevention First",
    description:
      "Practical guidance to help you protect your natural enamel and oral health between visits.",
    icon: ShieldCheck,
    tone: "lime" as const,
  },
];

export function ExperienceBento() {
  const reducedMotion = useSafeReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 bg-pure py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
            <span
              className="h-1.5 w-1.5 rounded-full bg-lime-hover"
              aria-hidden="true"
            />
            The Vela Approach
          </span>
          <h2
            id="experience-heading"
            className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
          >
            Better Care Begins with a Better Experience.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left Tall Vertical Clinical Care Photo + Frosted Bottom Caption */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[380px] overflow-hidden rounded-[26px] bg-stone lg:col-span-5"
          >
            <img
              src={MEDIA.servicePreventive}
              alt="Dentist calmly reviewing digital panoramic X-ray scan with a seated patient"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal/55 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
              <div className="inline-flex max-w-sm items-start gap-2.5 rounded-[18px] border border-white/65 bg-pure/92 px-4 py-3 text-xs font-medium leading-snug text-ink shadow-md backdrop-blur-md">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-charcoal"
                  aria-hidden="true"
                />
                <span>
                  We explain treatment options and next steps in plain language.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right 2×2 Numbered Experience Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {EXPERIENCE_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isLime = card.tone === "lime";

              return (
                <motion.article
                  key={card.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  className={`flex min-h-[210px] flex-col justify-between rounded-[24px] p-6 transition-shadow duration-300 sm:p-7 ${
                    isLime
                      ? "bg-lime text-charcoal shadow-[0_20px_48px_-24px_rgba(200,222,46,0.75)]"
                      : "border border-line bg-pearl/65 text-ink hover:border-line-strong hover:bg-pure hover:shadow-[0_18px_40px_-28px_rgba(15,16,13,0.16)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                        isLime
                          ? "bg-charcoal text-lime"
                          : "bg-lime text-charcoal"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span
                      className={`font-mono text-xs font-medium ${
                        isLime ? "text-charcoal/65" : "text-muted-ink/70"
                      }`}
                    >
                      {card.num}
                    </span>
                  </div>

                  <div className="mt-10">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isLime ? "text-charcoal/80" : "text-muted-ink"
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
      </div>
    </section>
  );
}
