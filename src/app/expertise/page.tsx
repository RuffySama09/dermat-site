import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { TreatmentExplorer } from "@/components/sections/treatment-explorer";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { treatments } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Expertise & Treatments",
  path: "/expertise",
  description:
    "Explore dermatology expertise including CO2 laser surgery, scar and keloid care, vitiligo surgery, pigmentation treatment, acne treatment, skin infections, laser hair removal, and dermatological surgery in Bangalore."
});

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise & Treatments"
        title="Dermatology care presented with precision, not noise."
        description="Each treatment area is framed as a diagnostic pathway: understand the condition, identify the driver, select the right intervention, and support recovery with clarity."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <TreatmentExplorer />
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Treatment library"
              title="A complete view of clinical focus areas."
              body="The following areas can be edited through the CMS and expanded as the content library grows."
            />
            <Button asChild>
              <Link href="/contact#appointment-form">
                Request consultation
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {treatments.map((treatment, index) => {
              const Icon = treatment.icon;
              return (
                <ScrollReveal key={treatment.slug} delay={(index % 4) * 0.04}>
                  <article className="min-h-[360px] border border-graphite/10 bg-pearl/68 p-6 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
                    <Icon className="size-6 text-emerald dark:text-champagne" />
                    <p className="mt-8 text-xs uppercase tracking-[0.22em] text-graphite/42 dark:text-pearl/42">
                      {treatment.eyebrow}
                    </p>
                    <h2 className="mt-4 text-2xl font-medium text-graphite dark:text-pearl">
                      {treatment.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                      {treatment.summary}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
