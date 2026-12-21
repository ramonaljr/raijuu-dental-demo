"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Clock,
  HelpCircle,
  MapPin,
  Phone,
  Plus,
  Star,
} from "lucide-react";
import { BRAND, FAQS, MEDIA, PATIENT_REVIEWS } from "@/lib/vela-data";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function StoriesFaq() {
  const reducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const featuredReviews = PATIENT_REVIEWS.slice(0, 3);
  const clinicFaqs = FAQS.slice(0, 5);

  return (
    <>
      {/* SECTION 8: Kind Words from Our Patients. (Pearl Band, 3 Crisp White Cards) */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="scroll-mt-20 bg-pure px-3 py-4 sm:px-5 lg:px-6"
      >
        <div className="mx-auto max-w-[1440px] rounded-[32px] bg-pearl px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
          <div className="mx-auto max-w-[1260px]">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-xl text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                  aria-hidden="true"
                />
                Patient Experiences
              </span>
              <h2
                id="reviews-heading"
                className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
              >
                Kind Words from Our Patients.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                The trust our patients place in us means everything. Rated{" "}
                <strong className="font-semibold text-ink">
                  {BRAND.rating}★
                </strong>{" "}
                across {BRAND.reviewCount}+ Austin demo reviews.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {featuredReviews.map((review, index) => (
                <motion.article
                  key={review.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-pure p-6 shadow-[0_14px_38px_-26px_rgba(15,16,13,0.14)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-charcoal text-charcoal"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[14.5px]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime font-mono text-xs font-semibold text-charcoal"
                    >
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {review.name}
                      </p>
                      <p className="truncate text-xs text-muted-ink">
                        {review.treatment}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Questions About Your Dental Visit? (White bg + Accordion) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 bg-pure py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Heading + Pearl Helper Box */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                  aria-hidden="true"
                />
                Good to Know
              </span>

              <h2
                id="faq-heading"
                className="mt-4 max-w-sm text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
              >
                Questions About Your Dental Visit?
              </h2>

              <div className="mt-7 max-w-sm rounded-[22px] border border-line bg-pearl p-6">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime text-charcoal"
                >
                  <HelpCircle className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                  Have a question we haven&apos;t covered? Our team is happy to
                  help before your visit.
                </p>
                <div className="mt-5">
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
                </div>
              </div>
            </div>

            {/* Right Clean Interactive Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {clinicFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[20px] border transition-colors ${
                      isOpen
                        ? "border-charcoal/25 bg-pearl/70"
                        : "border-line bg-pearl/45 hover:bg-pearl/70"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-[15px] font-semibold tracking-[-0.015em] text-ink sm:text-base">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen
                            ? "rotate-45 bg-lime text-charcoal"
                            : "border border-line bg-pure text-ink"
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
                          <p className="px-5 pb-5 pr-12 text-sm leading-relaxed text-muted-ink sm:px-6 sm:pb-6">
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

      {/* SECTION 10: A Calm Space for Your Dental Care. (Pearl Band, White Info Card + Lounge Photo) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 bg-pure px-3 pb-10 pt-2 sm:px-5 sm:pb-12 lg:px-6"
      >
        <div className="mx-auto max-w-[1440px] rounded-[32px] bg-pearl px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
          <div className="mx-auto grid max-w-[1260px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info Card */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-lime-hover"
                  aria-hidden="true"
                />
                Visit Vela
              </span>

              <h2
                id="contact-heading"
                className="mt-4 max-w-md text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
              >
                A Calm Space for Your Dental Care.
              </h2>

              <div className="mt-7 space-y-4 rounded-[24px] border border-line bg-pure p-6 shadow-[0_14px_38px_-26px_rgba(15,16,13,0.12)] sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                  >
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-muted-ink">
                      Address
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      {BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                  >
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-muted-ink">
                      Opening hours
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      Mon–Fri, 8:00 AM–6:00 PM · Sat, 9:00 AM–2:00 PM · Sun,
                      Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                  >
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-muted-ink">
                      Phone
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="font-mono text-sm font-semibold text-ink transition-colors hover:text-muted-ink"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BRAND.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure transition-colors hover:bg-ink/90"
                >
                  <span>Get Directions</span>
                  <AsteriskBadge
                    tone="lime"
                    size="sm"
                    className="transition-transform duration-300 group-hover:rotate-90"
                  />
                </a>

                <Link
                  href="/funnel?view=crm"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-charcoal"
                >
                  Inspect Dental CRM →
                </Link>
              </div>
            </motion.div>

            {/* Right Rounded Clinic Photo w/ Floating Lime Location Pill */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative overflow-hidden rounded-[26px] bg-stone lg:col-span-6"
            >
              <img
                src={MEDIA.clinicLounge}
                alt="Sunlit architectural reception lounge at Vela Dental Studio in Austin, TX"
                className="aspect-[4/3] w-full object-cover object-center sm:aspect-[5/4]"
                loading="lazy"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-mono text-[11px] font-semibold text-charcoal shadow-md">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Suite 210 · Austin, TX
              </span>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
