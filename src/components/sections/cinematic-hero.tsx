"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { ArrowDown, CalendarDays, Languages, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { GsapLightfield } from "@/components/animations/gsap-lightfield";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { StatCounter } from "@/components/sections/stat-counter";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { siteConfig, stats, trustSignals } from "@/content/site";

const words = ["Experience.", "Precision.", "Calm.", "Trust."];

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });
  const visualY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48]
  );
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 28]
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden px-5 pt-24 sm:px-6 sm:pt-28"
    >
      <div className="absolute inset-0 -z-20 bg-cinematic-light dark:bg-cinematic-dark" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.28] dark:opacity-[0.16]"
        style={{
          y: backgroundY,
          backgroundImage:
            "linear-gradient(115deg, transparent 0%, rgba(255,255,255,.55) 38%, transparent 62%), url('/assets/skin-topography.svg')",
          backgroundSize: "auto, 980px",
          backgroundPosition: "center, 62% 36%"
        }}
      />
      <GsapLightfield />

      <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-10 py-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-graphite/10 bg-pearl/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-graphite/56 backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7 dark:text-pearl/58"
          >
            <ShieldCheck className="size-4 text-emerald dark:text-champagne" />
            KMC Reg. No. 21274
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-5xl font-display text-6xl leading-[0.84] text-graphite dark:text-pearl sm:text-8xl lg:text-9xl xl:text-[10rem]"
          >
            42 Years of Trusted Dermatology.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-7 flex h-12 items-center overflow-hidden text-xl text-graphite/62 dark:text-pearl/62 sm:text-2xl"
          >
            <span className="mr-2">Rooted in</span>
            <div className="relative h-12 overflow-hidden">
              <motion.div
                animate={{ y: ["0%", "-75%"] }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatType: "reverse"
                }}
              >
                {words.map((word) => (
                  <span
                    key={word}
                    className="block h-12 font-medium text-emerald dark:text-champagne"
                  >
                    {word}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-graphite/64 dark:text-pearl/64"
          >
            {siteConfig.doctor.name} is a Consultant Dermatologist at Manipal
            Hospitals, Malleshwaram, bringing four decades of clinical judgment
            to skin disease, laser surgery, scars, pigmentation, acne, vitiligo
            surgery, and dermatological procedures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <MagneticButton>
              <Button asChild size="lg">
                <Link href="/contact#appointment-form">
                  <CalendarDays className="size-4" />
                  Request consultation
                </Link>
              </Button>
            </MagneticButton>
            <Button asChild variant="secondary" size="lg">
              <Link href="/expertise">Explore expertise</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-12 grid gap-6 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <StatCounter key={stat.label} {...stat} />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, filter: "blur(16px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative will-change-transform"
          style={{ y: visualY }}
        >
          <div className="luxury-surface relative mx-auto aspect-[4/5] max-w-[420px] overflow-hidden rounded-lg border border-graphite/10 bg-pearl/35 shadow-premium backdrop-blur-2xl dark:border-pearl/10 dark:bg-pearl/7 sm:max-w-[540px]">
            <Image
              src="/assets/clinic-architecture.svg"
              alt="Abstract architectural dermatology consultation visual"
              fill
              priority
              sizes="(min-width: 1024px) 540px, 90vw"
              className="object-cover opacity-[0.92]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite/62 to-transparent p-7 text-pearl">
              <p className="text-xs uppercase tracking-[0.26em] text-pearl/58">
                Malleshwaram, Bangalore
              </p>
              <p className="mt-3 max-w-sm text-2xl font-medium leading-tight">
                Precision skin care, rooted in experience.
              </p>
            </div>
          </div>

          <GlassPanel className="absolute -left-4 top-10 hidden w-[230px] p-5 sm:-left-10 md:block">
            <p className="text-xs uppercase tracking-[0.22em] text-graphite/45 dark:text-pearl/45">
              Languages
            </p>
            <div className="mt-4 flex items-center gap-3 text-sm font-medium">
              <Languages className="size-4 text-emerald dark:text-champagne" />
              English, Kannada, Hindi
            </div>
          </GlassPanel>

          <GlassPanel className="absolute -bottom-5 right-0 hidden w-[250px] p-5 sm:-right-6 md:block">
            <p className="text-xs uppercase tracking-[0.22em] text-graphite/45 dark:text-pearl/45">
              Consultation
            </p>
            <p className="mt-3 text-sm leading-6 text-graphite/72 dark:text-pearl/72">
              Monday to Saturday
              <br />
              10:00 AM - 07:00 PM
            </p>
          </GlassPanel>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.2em] text-graphite/42 dark:text-pearl/42 md:flex">
        Scroll
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </div>

      <div className="mx-auto grid max-w-7xl gap-3 pb-10 sm:grid-cols-2 md:grid-cols-4">
        {trustSignals.map((signal) => {
          const Icon = signal.icon;
          return (
            <GlassPanel key={signal.label} className="luxury-surface p-5 transition duration-300 hover:-translate-y-1">
              <Icon className="size-5 text-emerald dark:text-champagne" />
              <p className="mt-4 text-lg font-semibold text-graphite dark:text-pearl">
                {signal.label}
              </p>
              <p className="mt-1 text-sm text-graphite/55 dark:text-pearl/55">
                {signal.detail}
              </p>
            </GlassPanel>
          );
        })}
      </div>
    </section>
  );
}
