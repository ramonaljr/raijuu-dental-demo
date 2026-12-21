"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

/**
 * Hydration-safe reduced motion hook.
 * Always returns `false` on SSR and the initial client render pass,
 * then mirrors `prefers-reduced-motion` after mount to prevent React #418 mismatches.
 */
export function useSafeReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReduced);
}

/**
 * Signature Orvessa circular asterisk badge placed inside pill CTAs.
 */
export function AsteriskBadge({
  tone = "lime",
  size = "sm",
  className = "",
}: {
  tone?: "lime" | "charcoal" | "white";
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const toneClasses =
    tone === "lime"
      ? "bg-lime text-charcoal"
      : tone === "charcoal"
        ? "bg-charcoal text-lime"
        : "bg-pure text-charcoal";

  const sizeClasses =
    size === "xs"
      ? "h-5 w-5"
      : size === "md"
        ? "h-8 w-8"
        : "h-6 w-6";

  const iconClasses =
    size === "xs" ? "h-2.5 w-2.5" : size === "md" ? "h-4 w-4" : "h-3 w-3";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full ${toneClasses} ${sizeClasses} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={iconClasses}
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      >
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="5.07" y1="8" x2="18.93" y2="16" />
        <line x1="18.93" y1="8" x2="5.07" y2="16" />
      </svg>
    </span>
  );
}

export function PremiumShell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
