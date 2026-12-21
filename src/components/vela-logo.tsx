interface VelaLogoProps {
  tone?: "dark" | "light";
  showSubtitle?: boolean;
  compact?: boolean;
  className?: string;
}

export function VelaLogo({
  tone = "dark",
  showSubtitle = false,
  compact = false,
  className = "",
}: VelaLogoProps) {
  const isLight = tone === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-lime text-charcoal ${
          compact ? "h-6 w-6" : "h-7 w-7"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={compact ? "h-3 w-3" : "h-3.5 w-3.5"}
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinecap="round"
        >
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="5.07" y1="8" x2="18.93" y2="16" />
          <line x1="18.93" y1="8" x2="5.07" y2="16" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold uppercase ${
            compact
              ? "text-[15px] tracking-[0.18em]"
              : "text-[13px] tracking-[0.22em]"
          } ${isLight ? "text-pure" : "text-ink"}`}
        >
          {compact ? "VELA" : "Vela Dental"}
        </span>
        {showSubtitle ? (
          <span
            className={`mt-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
              isLight ? "text-muted-inverse" : "text-muted-ink"
            }`}
          >
            Modern Smile Studio · Austin
          </span>
        ) : null}
      </span>
    </span>
  );
}
