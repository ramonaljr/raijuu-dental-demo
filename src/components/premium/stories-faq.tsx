"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { HelpCircle, Phone, Plus, Star } from "lucide-react";
import { BRAND, FAQS, MEDIA, PATIENT_REVIEWS } from "@/lib/vela-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function StoriesFaq() {
  const reducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <>
      {/* Verified Patient Reviews */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="scroll-mt-20 border-t border-line bg-pure py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-charcoal"
                  aria-hidden="true"
                />
                Patient Stories
              </span>
              <h2
                id="reviews-heading"
                className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Trusted by{" "}
                <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                  Austin Smiles
                </em>{" "}
                Every Week.
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-line bg-pearl px-4 py-2.5">
              <div className="flex items-center gap-0.5 text-charcoal">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-lime text-charcoal"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-ink">
                {BRAND.rating} · {BRAND.reviewCount}+ Reviews
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PATIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-pearl/75 p-6 transition-colors hover:border-line-strong hover:bg-pure"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-charcoal text-charcoal"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-line bg-pure px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-ink">
                      {review.rating}.0
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                        review.accentTone === "lime"
                          ? "bg-lime text-charcoal"
                          : review.accentTone === "charcoal"
                            ? "bg-charcoal text-lime"
                            : "border border-line bg-pure text-charcoal"
                      }`}
                    >
                      {review.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {review.name}
                    </p>
                    <p className="truncate text-xs text-muted-ink">
                      {review.treatment}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Orvessa 12-Col Sticky FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 border-t border-line bg-pearl/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Left Heading + Pearl Help Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-charcoal"
                  aria-hidden="true"
                />
                Common Questions
              </span>

              <h2
                id="faq-heading"
                className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Questions About Your{" "}
                <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                  Dental Visit?
                </em>
              </h2>

              <div className="mt-7 rounded-[26px] border border-line bg-pure p-6 shadow-sm">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime text-charcoal"
                >
                  <HelpCircle className="h-5 w-5" />
                </span>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink">
                  Still have a quick question?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  Ask about PPO eligibility, anxious-patient accommodations, or
                  holding a same-day urgent care slot.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/funnel"
                    className="group inline-flex items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure transition-colors hover:bg-ink/90"
                  >
                    <span>Contact Our Team</span>
                    <AsteriskBadge
                      tone="lime"
                      size="sm"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </Link>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink transition-colors hover:text-muted-ink"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Accordion Pills */}
            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[22px] border bg-pure transition-colors ${
                      isOpen ? "border-charcoal/30 shadow-sm" : "border-line"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="text-base font-semibold tracking-[-0.015em] text-ink sm:text-[17px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen
                            ? "rotate-45 bg-lime text-charcoal"
                            : "bg-pearl text-ink"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          initial={
                            reducedMotion ? false : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            reducedMotion ? undefined : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 pr-14 text-sm leading-relaxed text-muted-ink sm:px-6 sm:pb-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Finale: "A Calm Space for Your Dental Care" */}
      <section
        aria-labelledby="finale-heading"
        className="bg-pure px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <ScrollcraftSpotlightCard
            tilt={false}
            spotlightColor="rgba(221, 242, 71, 0.16)"
            className="relative overflow-hidden rounded-[30px] bg-charcoal p-8 sm:p-12 lg:p-16"
          >
            <img
              src={MEDIA.clinicLounge}
              alt="Quiet architectural waiting lounge at Vela Dental Studio"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/76 to-charcoal/42" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal/55 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-lime backdrop-blur-md">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-lime"
                  aria-hidden="true"
                />
                {BRAND.availability} · {BRAND.city}
              </span>

              <h2
                id="finale-heading"
                className="mt-5 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-pure sm:text-5xl lg:text-[3.5rem]"
              >
                A Calm Space for Your{" "}
                <em className="font-serif text-[1.08em] font-normal italic text-lime">
                  Dental Care
                </em>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Book your new patient exam, check PPO insurance estimates
                instantly, or inspect the interactive Dental GHL CRM pipeline
                behind the scenes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ScrollcraftMagnet>
                  <Link
                    href="/funnel"
                    className="group inline-flex items-center gap-3 rounded-full bg-lime py-2.5 pl-6 pr-2.5 text-sm font-semibold text-charcoal shadow-[0_14px_34px_-12px_rgba(221,242,71,0.6)] transition-colors hover:bg-lime-hover"
                  >
                    <span>Book an Appointment</span>
                    <AsteriskBadge
                      tone="charcoal"
                      size="sm"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </Link>
                </ScrollcraftMagnet>

                <Link
                  href="/funnel?view=crm"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-charcoal/45 px-5 py-3 text-sm font-semibold text-pure backdrop-blur-md transition-colors hover:border-lime hover:text-lime"
                >
                  Inspect Dental CRM
                </Link>
              </div>
            </div>
          </ScrollcraftSpotlightCard>
        </div>
      </section>
    </>
  );
}
