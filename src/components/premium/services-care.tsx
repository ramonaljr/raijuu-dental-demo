"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, Mail, Phone, X } from "lucide-react";
import {
  BRAND,
  type OrvessaService,
} from "@/lib/vela-data";
import { ServiceBento } from "@/components/premium/service-bento";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function ServicesCare() {
  const reducedMotion = useSafeReducedMotion();
  const [activeService, setActiveService] = useState<OrvessaService | null>(
    null
  );
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const asteriskRotate = useTransform(scrollYProgress, [0, 1], [-18, 42]);

  useEffect(() => {
    if (!activeService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveService(null);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeService]);

  return (
    <>
      {/* SECTION 3: Complete Care for Every Stage of Your Smile. (mixed-size tiles) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="scroll-mt-20 bg-pure py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h2
                id="services-heading"
                className="text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.5rem]"
              >
                Complete Care for Every Stage of Your Smile.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                From prevention to restorative and cosmetic treatments, our team
                helps you maintain a healthy smile with care tailored to you.
              </p>
            </motion.div>
          </div>

          <ServiceBento onOpen={setActiveService} />
        </div>
      </section>

      {/* SECTION 4: Ready to Make Your Smile a Priority? (Full-Width Jet-Black CTA) */}
      <section
        aria-labelledby="priority-cta-heading"
        className="bg-pure px-3 py-4 sm:px-5 lg:px-6"
      >
        <div
          ref={bannerRef}
          className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-charcoal px-6 pb-14 pt-32 text-pure sm:px-10 sm:py-16 lg:px-16"
        >
          {/* Oversized electric-lime asterisk graphic bleeding into top-right corner */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { rotate: asteriskRotate }}
            className="pointer-events-none absolute -right-10 -top-12 flex h-36 w-36 items-center justify-center rounded-full bg-lime text-charcoal will-change-transform sm:-right-10 sm:-top-16 sm:h-72 sm:w-72"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-14 w-14 -translate-x-2 translate-y-2 sm:h-28 sm:w-28"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="12" y1="3" x2="12" y2="21" />
              <line x1="4.21" y1="7.5" x2="19.79" y2="16.5" />
              <line x1="19.79" y1="7.5" x2="4.21" y2="16.5" />
            </svg>
          </motion.div>

          <div className="relative z-10 mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2
                id="priority-cta-heading"
                className="max-w-lg text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-pure sm:text-[2.75rem]"
              >
                Ready to Make Your Smile a Priority?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                Our team is here to answer your questions, check PPO benefits,
                and help you plan your next visit.
              </p>

              <div className="mt-7">
                <ScrollcraftMagnet>
                  <Link
                    href="/funnel"
                    className="group inline-flex items-center gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-sm font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                  >
                    <span>Request an Appointment</span>
                    <AsteriskBadge
                      tone="charcoal"
                      size="sm"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </Link>
                </ScrollcraftMagnet>
              </div>
            </div>

            {/* Right Translucent Contact Card */}
            <div className="rounded-[22px] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
              <a
                href={BRAND.phoneHref}
                className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.06]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                >
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] text-white/55">Call the clinic</p>
                  <p className="font-mono text-sm font-semibold text-pure transition-colors group-hover:text-lime">
                    {BRAND.phone}
                  </p>
                </div>
              </a>

              <div className="my-2 h-px bg-white/10" />

              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.06]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                >
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] text-white/55">Email our team</p>
                  <p className="break-all text-sm font-semibold text-pure transition-colors group-hover:text-lime">
                    {BRAND.email}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Service Guide Modal */}
      <AnimatePresence>
        {activeService ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-sm sm:p-6"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={
                reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-line bg-pure shadow-[0_32px_90px_-24px_rgba(15,16,13,0.5)]"
            >
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-stone">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className={`h-full w-full object-cover ${activeService.imagePosition ?? "object-center"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent" />

                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service guide"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-pure/95 text-charcoal shadow-sm transition-colors hover:bg-lime"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>

                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-full bg-lime px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      {activeService.tag}
                    </span>
                    <h3
                      id="service-modal-title"
                      className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-pure sm:text-3xl"
                    >
                      {activeService.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-charcoal/80 px-3.5 py-1.5 font-mono text-xs text-pure backdrop-blur-sm">
                    {activeService.duration} · {activeService.startingPriceLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="space-y-3.5 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                  {activeService.guideParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 rounded-[20px] border border-line bg-pearl p-5">
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                    Included at Vela
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {activeService.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-lime text-charcoal"
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-pearl"
                  >
                    Close guide
                  </button>
                  <Link
                    href={`/funnel?visit=${activeService.funnelVisitValue}`}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-sm font-semibold text-pure transition-colors hover:bg-ink/90"
                  >
                    <span>Book {activeService.shortTitle}</span>
                    <AsteriskBadge
                      tone="lime"
                      size="sm"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
