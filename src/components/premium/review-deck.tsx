"use client";

import { useState } from "react";
import { motion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PATIENT_REVIEWS } from "@/lib/vela-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const COUNT = PATIENT_REVIEWS.length;
const CARD_TONES = [
  "bg-lime text-charcoal",
  "bg-charcoal text-pure",
  "bg-pure text-ink",
  "bg-stone text-ink",
] as const;

/**
 * A deck of patient notes. Drag the top card away or use the arrows, and it
 * goes to the back of the pile.
 * Structure after "Testimonial Deck" on 21st.dev
 * (https://21st.dev/@vora-aryan/components/prestige-testimonial-deck),
 * written here.
 */
export function ReviewDeck() {
  const reduced = useSafeReducedMotion();
  const [top, setTop] = useState(0);

  const move = (step: number) => setTop((i) => (i + step + COUNT) % COUNT);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
      move(info.offset.x < 0 ? 1 : -1);
    }
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Patient reviews">
      <div className="relative h-[430px] sm:h-[400px]">
        {PATIENT_REVIEWS.map((review, index) => {
          const depth = (index - top + COUNT) % COUNT;
          const isTop = depth === 0;
          return (
            <motion.figure
              key={review.id}
              aria-hidden={!isTop}
              drag={isTop ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.7}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={onDragEnd}
              whileDrag={{ cursor: "grabbing" }}
              initial={false}
              animate={{
                y: depth * 16,
                scale: 1 - depth * 0.045,
                rotate: reduced ? 0 : [0, 2.4, -2, 1.2][depth],
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 28 }
              }
              style={{ zIndex: COUNT - depth, transformOrigin: "50% 100%" }}
              className={`absolute inset-x-0 top-0 m-0 flex h-[370px] touch-pan-y flex-col justify-between rounded-[28px] p-7 shadow-[0_18px_44px_-28px_rgba(15,16,13,0.35)] select-none sm:h-[336px] sm:p-9 ${
                CARD_TONES[index % CARD_TONES.length]
              } ${isTop ? "cursor-grab" : ""}`}
            >
              <blockquote className="text-[1.05rem] font-medium leading-[1.45] tracking-[-0.015em] text-pretty sm:text-[1.3rem]">
                {review.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="block font-semibold">{review.name}</span>
                <span className="opacity-80">{review.treatment}</span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => move(-1)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/25 text-ink transition-colors hover:bg-charcoal hover:text-pure"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => move(1)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-pure transition-colors hover:bg-lime hover:text-charcoal"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p aria-live="polite" className="ml-2 text-sm text-muted-ink tabular-nums">
          <span className="sr-only">{PATIENT_REVIEWS[top].name}, review </span>
          {top + 1} of {COUNT}
        </p>
      </div>
    </div>
  );
}
