"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Navigation } from "lucide-react";
import { useMemo, useState } from "react";
import { clinics } from "@/content/site";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ClinicMap() {
  const [activeName, setActiveName] = useState(clinics[0].name);
  const activeClinic = useMemo(
    () => clinics.find((clinic) => clinic.name === activeName) || clinics[0],
    [activeName]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
      <ScrollReveal>
        <div className="luxury-surface relative min-h-[460px] overflow-hidden rounded-lg border border-graphite/10 bg-graphite text-pearl shadow-premium dark:border-pearl/10 sm:min-h-[560px]">
          <AnimatePresence mode="wait">
            <motion.iframe
              key={activeClinic.name}
              title={`${activeClinic.name} map`}
              src={activeClinic.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              initial={{ opacity: 0, scale: 1.01, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.01, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 size-full border-0 grayscale-[0.18] contrast-[0.95] saturate-[0.75]"
              allowFullScreen
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-graphite/45 via-transparent to-graphite/82"
          />
          <div className="absolute left-5 top-5 z-10 flex flex-wrap items-center gap-2 sm:left-8 sm:top-8">
            <span className="rounded-full border border-pearl/12 bg-graphite/62 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-pearl/70 backdrop-blur-xl">
              Embedded Google Map
            </span>
            <span className="rounded-full border border-pearl/12 bg-pearl/10 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-pearl/70 backdrop-blur-xl">
              {activeClinic.active ? "Primary" : "Associated"}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-pearl/12 bg-graphite/68 p-5 backdrop-blur-2xl sm:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-champagne/80">
                  {activeClinic.type}
                </p>
                <h3 className="mt-3 max-w-xl font-display text-4xl leading-none sm:text-5xl">
                  {activeClinic.name}
                </h3>
                <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-pearl/72">
                  <MapPin className="size-4 text-champagne" />
                  <span>{activeClinic.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-pearl/62">
                  <Clock className="size-4 text-champagne" />
                  {activeClinic.hours}
                </p>
              </div>
              <Button
                asChild
                variant="secondary"
                className="border-pearl/16 bg-pearl/10 text-pearl hover:bg-pearl/14"
              >
                <a href={activeClinic.mapUrl} target="_blank" rel="noreferrer">
                  Directions
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid content-start gap-4">
        {clinics.map((clinic, index) => {
          const Icon = clinic.icon;
          const isActive = clinic.name === activeClinic.name;
          return (
            <ScrollReveal key={clinic.name} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setActiveName(clinic.name)}
                className={cn(
                  "luxury-surface w-full rounded-lg border p-6 text-left shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald/10 dark:focus-visible:ring-champagne/10",
                  isActive
                    ? "border-emerald/30 bg-pearl dark:border-champagne/30 dark:bg-pearl/10"
                    : "border-graphite/10 bg-pearl/68 hover:border-emerald/25 dark:border-pearl/10 dark:bg-pearl/7 dark:hover:border-champagne/25"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid size-12 place-items-center rounded-lg bg-emerald/10 text-emerald dark:bg-champagne/10 dark:text-champagne">
                    <Icon className="size-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-graphite/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-graphite/44 dark:border-pearl/10 dark:text-pearl/44">
                    {isActive ? <Navigation className="size-3" /> : null}
                    {clinic.active ? "Primary" : "Verify"}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-medium text-graphite dark:text-pearl">
                  {clinic.name}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-graphite/42 dark:text-pearl/42">
                  {clinic.type}
                </p>
                <p className="mt-5 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                  {clinic.notes}
                </p>
                <p className="mt-4 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                  {clinic.hours}
                </p>
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
