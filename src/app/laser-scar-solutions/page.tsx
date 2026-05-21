import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { laserScarHighlights } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Laser & Scar Solutions",
  path: "/laser-scar-solutions",
  description:
    "CO2 laser surgery, scar treatment, hypertrophic scar care, keloid treatment, benign lesion removal, vitiligo surgery evaluation, and dermatological surgery in Bangalore."
});

export default function LaserScarSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Laser & Scar Solutions"
        title="Procedure-led dermatology with restraint and precision."
        description="Laser and scar work should never feel casual. The right plan begins with diagnosis, skin-type judgment, procedural intent, and recovery planning."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <ScrollReveal>
            <div className="relative min-h-[560px] overflow-hidden border border-graphite/10 bg-graphite p-8 text-pearl shadow-premium dark:border-pearl/10">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-80"
                style={{
                  backgroundImage: "url('/assets/laser-lightfield.svg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
              <div className="relative z-10 max-w-md">
                <p className="text-xs uppercase tracking-[0.28em] text-pearl/48">
                  CO2 laser / scars / keloids
                </p>
                <h2 className="mt-5 font-display text-6xl leading-[0.9]">
                  Every mark has a biology.
                </h2>
                <p className="mt-6 text-sm leading-7 text-pearl/64">
                  Scar care is planned around texture, thickness, symptoms,
                  location, skin type, and recurrence tendency.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <SectionHeading
              eyebrow="Treatment scope"
              title="From scar behavior to procedural recovery."
              body="The focus is not aggressive intervention. It is correct case selection, procedural precision, patient comfort, and follow-up clarity."
            />
            <div className="mt-10 grid gap-3">
              {laserScarHighlights.map((item, index) => (
                <ScrollReveal key={item} delay={index * 0.04}>
                  <div className="flex items-center gap-4 border border-graphite/10 bg-pearl/68 p-4 shadow-sm backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
                    <CheckCircle2 className="size-5 shrink-0 text-emerald dark:text-champagne" />
                    <span className="text-sm font-medium text-graphite dark:text-pearl">
                      {item}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <Button asChild className="mt-10">
              <Link href="/contact#appointment-form">
                Request laser or scar evaluation
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
