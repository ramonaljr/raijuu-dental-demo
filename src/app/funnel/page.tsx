import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { VelaLogo } from "@/components/vela-logo";
import { SiteFooter } from "@/components/site-footer";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { BRAND } from "@/lib/vela-data";

export default function FunnelPage() {
  return (
    <div className="min-h-screen bg-charcoal text-pure">
      {/* Cohesive Orvessa Charcoal + Lime Header */}
      <header data-funnel-chrome className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="shrink-0"
              aria-label="Back to Vela Dental Studio"
            >
              <VelaLogo tone="light" />
            </Link>
            <span className="hidden rounded-full border border-lime/35 bg-lime/10 px-3 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-lime sm:inline-flex">
              Funnel + Dental CRM Demo
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-lime/50 hover:text-lime md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Studio
            </Link>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-pure px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-lime"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </header>

      <main data-funnel-embed-shell className="vela-grid-dark pb-16">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
              <div className="h-10 w-64 animate-pulse rounded-full bg-white/10" />
              <div className="mt-6 h-[460px] animate-pulse rounded-[28px] bg-white/5" />
            </div>
          }
        >
          <FunnelWorkspace />
        </Suspense>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}
