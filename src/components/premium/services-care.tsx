"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check, Clock, X } from "lucide-react";
import {
  DENTAL_SERVICES,
  type DentalService,
  type ServiceCategory,
} from "@/lib/vela-data";
import {
  AsteriskBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Preventive",
  "Cosmetic",
  "Restorative",
];

function ServiceImageWipe({
  service,
  reducedMotion,
}: {
  service: DentalService;
  reducedMotion: boolean;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(10% 0% 0% 0% round 18px)", "inset(0% 0% 0% 0% round 18px)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-stone"
    >
      <motion.div
        className="h-full w-full will-change-transform"
        style={reducedMotion ? undefined : { clipPath, scale }}
      >
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-pure/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal shadow-sm backdrop-blur-sm">
          {service.category}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-medium text-pure backdrop-blur-sm">
          <Clock className="h-3 w-3 text-lime" aria-hidden="true" />
          {service.duration}
        </span>
      </div>
    </div>
  );
}

export function ServicesCare() {
  const reducedMotion = useSafeReducedMotion();
  const [filter, setFilter] = useState<"All" | ServiceCategory>("All");
  const [activeService, setActiveService] = useState<DentalService | null>(null);

  const visibleServices =
    filter === "All"
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((service) => service.category === filter);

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
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-pure py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
              <span
                className="h-1.5 w-1.5 rounded-full bg-charcoal"
                aria-hidden="true"
              />
              Treatments &amp; Care
            </span>
            <h2
              id="services-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
            >
              Complete Care for{" "}
              <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em]">
                Every Stage
              </em>{" "}
              of Your Smile.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental services by category"
            className="flex flex-wrap items-center gap-1.5 self-start rounded-full border border-line bg-pearl p-1.5 lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    selected
                      ? "text-pure"
                      : "text-muted-ink hover:text-ink"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "service-cat-pill"}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-charcoal"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveService(service)}
              className="group flex h-full flex-col rounded-[24px] border border-line bg-pearl p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-pure hover:shadow-[0_22px_50px_-24px_rgba(17,19,18,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
            >
              <ServiceImageWipe
                service={service}
                reducedMotion={reducedMotion}
              />

              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                    {service.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-pure text-ink transition-colors group-hover:border-charcoal group-hover:bg-lime"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-ink">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="font-mono text-xs font-medium text-ink">
                    {service.startingPriceLabel}
                  </span>
                  <span className="text-xs font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4">
                    View guide
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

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
              initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-line bg-pure shadow-[0_32px_90px_-24px_rgba(17,19,18,0.5)]"
            >
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-stone">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent" />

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
                    <span className="inline-flex rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      {activeService.category}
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
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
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
    </section>
  );
}
