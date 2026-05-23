"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { treatments } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function TreatmentExplorer() {
  const [activeSlug, setActiveSlug] = useState(treatments[0].slug);
  const active = useMemo(
    () => treatments.find((item) => item.slug === activeSlug) || treatments[0],
    [activeSlug]
  );
  const ActiveIcon = active.icon;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-2">
        {treatments.map((treatment) => (
          <button
            key={treatment.slug}
            type="button"
            onClick={() => setActiveSlug(treatment.slug)}
            className={cn(
              "luxury-surface group flex items-center justify-between rounded-lg border p-4 text-left transition",
              activeSlug === treatment.slug
                ? "border-gold/30 bg-gold/5 shadow-glass"
                : "border-transparent hover:border-charcoal/10 hover:bg-ivory/58"
            )}
          >
            <span>
              <span className="block text-sm font-semibold text-charcoal">
                {treatment.title}
              </span>
              <span className="mt-1 block text-xs text-charcoal/48">
                {treatment.eyebrow}
              </span>
            </span>
            <ChevronRight
              className={cn(
                "size-4 text-charcoal/36 transition group-hover:translate-x-1",
                activeSlug === treatment.slug && "text-gold"
              )}
            />
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-lg border border-charcoal/10 bg-charcoal p-8 text-ivory shadow-premium">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(201,168,76,.2), transparent 42%), url('/assets/laser-lightfield.svg')",
            backgroundSize: "auto, cover",
            backgroundPosition: "center"
          }}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <div className="grid size-14 place-items-center rounded-lg border border-gold/20 bg-gold/10">
              <ActiveIcon className="size-6 text-gold" />
            </div>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-ivory/42">
              {active.eyebrow}
            </p>
            <h3 className="mt-4 max-w-xl font-display text-5xl leading-[0.95]">
              {active.title}
            </h3>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ivory/68">
              {active.details}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {active.cues.map((cue) => (
                <span
                  key={cue}
                  className="rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-ivory/62"
                >
                  {cue}
                </span>
              ))}
            </div>
            <Button asChild variant="secondary" className="mt-10 border-gold/30 bg-gold/10 text-ivory hover:bg-gold/20">
              <Link href="/contact#appointment-form">
                Request evaluation
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
