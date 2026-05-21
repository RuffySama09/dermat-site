import Link from "next/link";
import { ArrowUpRight, Microscope, ShieldCheck, Sparkles } from "lucide-react";
import { CinematicHero } from "@/components/sections/cinematic-hero";
import { ArticleCard } from "@/components/sections/article-card";
import { BookingForm } from "@/components/sections/booking-form";
import { PatientJourney } from "@/components/sections/patient-journey";
import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/sections/timeline";
import { TreatmentExplorer } from "@/components/sections/treatment-explorer";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import {
  articles,
  philosophyPillars,
  siteConfig
} from "@/content/site";
import { localBusinessSchema, physicianSchema, websiteSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[physicianSchema(), localBusinessSchema(), websiteSchema()]} />
      <CinematicHero />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Clinical philosophy"
              title="Calm skin care begins with careful seeing."
              body="The website is designed around the same principle patients look for in a dermatologist: precision without rush, medical clarity without coldness, and care that feels considered from the first interaction."
            />
          </ScrollReveal>
          <div className="grid gap-4">
            {philosophyPillars.map((pillar, index) => (
              <ScrollReveal key={pillar.title} delay={index * 0.05}>
                <div className="border-t border-graphite/10 py-6 dark:border-pearl/10">
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald/72 dark:text-champagne/72">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-medium text-graphite dark:text-pearl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                    {pillar.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-ivory dark:bg-[#141312]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.18] dark:opacity-[0.12]"
          style={{
            backgroundImage: "url('/assets/skin-topography.svg')",
            backgroundSize: "960px",
            backgroundPosition: "right top"
          }}
        />
        <div className="section-shell relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Expertise"
              title="A precise treatment vocabulary for complex skin."
              body="Explore dermatology, laser, surgical, pigmentation, scar, acne, infection, and vitiligo care through a diagnostic lens."
            />
            <Button asChild variant="secondary">
              <Link href="/expertise">
                View all expertise
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-14">
            <TreatmentExplorer />
          </div>
        </div>
      </section>

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Career journey"
            title="Four decades of clinical continuity."
            body="A professional journey spanning medical training, dermatology practice, laser and surgical dermatology, academic contribution, and current consultation at Manipal Hospitals."
            align="center"
          />
          <div className="mt-14">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="section-pad bg-graphite text-pearl dark:bg-[#0f0f0e]">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="Patient experience"
              title="Trust is built in the quiet details."
              body="Accurate diagnosis, personal attention, multilingual care, and low-friction consultation pathways shape the experience."
              className="[&_h2]:text-pearl [&_div]:text-pearl/62"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Microscope, label: "Accurate diagnosis" },
                { icon: ShieldCheck, label: "Personal attention" },
                { icon: Sparkles, label: "Fast-tracked services" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="border border-pearl/10 bg-pearl/8 p-6 backdrop-blur-xl"
                  >
                    <Icon className="size-6 text-champagne" />
                    <p className="mt-8 text-lg font-medium">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-14">
            <PatientJourney />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Editorial insights"
              title="Clear thinking for skin health."
              body="A premium editorial system for patient education around skin science, procedures, prevention, and recovery."
            />
            <Button asChild variant="secondary">
              <Link href="/insights">
                Read insights
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-emerald/70 dark:text-champagne/70">
              Appointment
            </p>
            <h2 className="mt-4 font-display text-5xl leading-none text-graphite dark:text-pearl">
              Request a consultation with {siteConfig.doctor.name}.
            </h2>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
