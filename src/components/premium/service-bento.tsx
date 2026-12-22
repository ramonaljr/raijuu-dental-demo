"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ORVESSA_SERVICES, type OrvessaService } from "@/lib/vela-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

type Tile = { id: string; span: string; tone: "photo" | "lime" | "charcoal" };

// 4 photos, each used once. The other two services get a brand colour.
const TILES: Tile[] = [
  { id: "teeth-whitening", span: "sm:col-span-2 lg:row-span-2", tone: "photo" },
  { id: "general-dentistry", span: "sm:col-span-2", tone: "photo" },
  { id: "dental-implants", span: "", tone: "photo" },
  { id: "tooth-extraction", span: "", tone: "charcoal" },
  { id: "cosmetic-dentistry", span: "sm:col-span-2", tone: "lime" },
  { id: "root-canal", span: "sm:col-span-2", tone: "photo" },
];

const TONES = {
  photo: "bg-charcoal text-pure",
  lime: "bg-lime text-charcoal",
  charcoal: "bg-charcoal text-pure",
} as const;

/**
 * All six services in one mixed-size grid.
 * Structure after "Bento Grid" on 21st.dev
 * (https://21st.dev/@lavikatiyar/components/bento-grid), written here.
 */
export function ServiceBento({
  onOpen,
}: {
  onOpen: (service: OrvessaService) => void;
}) {
  const reduced = useSafeReducedMotion();

  return (
    <ul className="mt-10 grid auto-rows-[260px] gap-3 sm:grid-cols-2 sm:gap-4 lg:auto-rows-[280px] lg:grid-cols-4">
      {TILES.map((tile, index) => {
        const service = ORVESSA_SERVICES.find((s) => s.id === tile.id);
        if (!service) return null;
        const photo = tile.tone === "photo";
        return (
          <motion.li
            key={tile.id}
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: reduced ? 0 : (index % 3) * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={tile.span}
          >
            <button
              type="button"
              onClick={() => onOpen(service)}
              className={`group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[28px] p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal ${TONES[tile.tone]}`}
            >
              {photo && (
                <>
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${tile.id === "teeth-whitening" ? "object-[50%_30%]" : service.imagePosition ?? "object-center"}`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-4/5 bg-linear-to-t from-charcoal via-charcoal/70 to-transparent"
                  />
                </>
              )}
              <span
                aria-hidden="true"
                className={`absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                  tile.tone === "lime" ? "bg-charcoal text-lime" : "bg-lime text-charcoal"
                }`}
              >
                <ArrowUpRight className="h-4.5 w-4.5" />
              </span>
              <span
                className={`relative font-semibold leading-[1.05] tracking-[-0.03em] ${
                  tile.span ? "text-[1.75rem] sm:text-[2.1rem]" : "text-[1.6rem]"
                }`}
              >
                {service.title}
              </span>
              <span className="relative mt-2 max-w-md text-[14px] leading-relaxed">
                {service.description}
              </span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}
