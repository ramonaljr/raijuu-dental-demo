import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { VelaLogo } from "@/components/vela-logo";
import { SiteFooter } from "@/components/site-footer";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import {
  BRAND,
  DENTAL_SERVICES,
  JOURNEY_STEPS,
  MEDIA,
  PATIENT_REVIEWS,
} from "@/lib/vela-data";

export default function BasicDentalPage() {
  const coreServices = DENTAL_SERVICES.slice(0, 3);
  const topReviews = PATIENT_REVIEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-pure text-ink">
      {/* Simple Static Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-pure/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/basic" className="shrink-0">
            <VelaLogo tone="dark" />
          </Link>

          <nav
            aria-label="Basic navigation"
            className="hidden items-center gap-7 text-sm font-medium text-muted-ink md:flex"
          >
            <a href="#services" className="transition-colors hover:text-ink">
              Services
            </a>
            <a href="#process" className="transition-colors hover:text-ink">
              First Visit
            </a>
            <a href="#reviews" className="transition-colors hover:text-ink">
              Reviews
            </a>
            <a href="#book" className="transition-colors hover:text-ink">
              Request Visit
            </a>
          </nav>

          <a
            href="#book"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-pure transition-colors hover:bg-ink/85 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Book a Visit
            <ArrowRight className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Restrained Static Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pearl px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                <span
                  className="h-2 w-2 rounded-full bg-lime-hover"
                  aria-hidden="true"
                />
                {BRAND.availability} · Basic Brochure Tier
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]">
                Modern Dental Care,{" "}
                <span className="font-serif text-[1.12em] font-normal italic text-ink">
                  Kept Calm &amp; Clear.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
                {BRAND.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:bg-ink/85"
                >
                  Request Appointment
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime text-charcoal">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-pearl"
                >
                  <Phone className="h-4 w-4 text-muted-ink" aria-hidden="true" />
                  {BRAND.phone}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {BRAND.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {BRAND.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[28px] border border-line bg-pearl">
                <img
                  src={MEDIA.heroClinic}
                  alt="Bright modern treatment suite at Vela Dental Studio"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Service Cards */}
        <section id="services" className="border-t border-line bg-pearl py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
                Core Services
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Everyday care &amp; bright, lasting smiles.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {coreServices.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-pure"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-pure/95 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink">
                      {service.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {service.title}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-muted-ink">
                        {service.duration}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-ink">
                      {service.description}
                    </p>
                    <p className="mt-5 border-t border-line pt-4 font-mono text-xs font-medium text-ink">
                      {service.startingPriceLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Visit Steps */}
        <section id="process" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
                How It Works
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Four simple steps from scan to smile.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="rounded-[24px] border border-line bg-pearl p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-charcoal font-mono text-xs font-semibold text-lime">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {step.description}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-ink/70">
                    {step.duration} · {step.comfortHighlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Reviews */}
        <section id="reviews" className="border-t border-line bg-pearl py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
                  Patient Reviews
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                  Rated {BRAND.rating} by {BRAND.reviewCount}+ Austin neighbors.
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-muted-ink"
              >
                Explore interactive Premium demo →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {topReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-[24px] border border-line bg-pure p-6"
                >
                  <div className="flex items-center gap-1 text-charcoal">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-lime text-charcoal"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-xs font-semibold text-lime">
                        {review.initials}
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {review.name}
                      </p>
                      <p className="font-mono text-[11px] text-muted-ink">
                        {review.treatment}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Static Appointment Request Section */}
        <section id="book" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink">
                Request an Appointment
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Ready for a calm, unhurried visit?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
                Send a quick note below and our coordinator will follow up with
                the earliest available chair time and PPO coverage estimate.
              </p>
              <div className="mt-6 space-y-2 text-sm text-ink">
                <p className="font-mono">{BRAND.phone}</p>
                <p className="text-muted-ink">{BRAND.address}</p>
                <p className="text-muted-ink">{BRAND.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
