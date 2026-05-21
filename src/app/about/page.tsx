import type { Metadata } from "next";
import { Award, BookOpenText, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/sections/timeline";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { memberships, philosophyPillars, siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Dr. Desai",
  path: "/about",
  description:
    "Learn about Dr. Shankar Datturao Desai, Consultant Dermatologist in Bangalore with 42 years of experience, JJM Davangere qualifications, research contributions, and professional memberships."
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Dr. Desai"
        title="A dermatologist shaped by time, ethics, and clinical attention."
        description="This is not a resume page. It is a personal professional portrait of a senior dermatologist whose practice is grounded in diagnosis, restraint, education, and continuity of care."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Professional identity"
            title="Experience that speaks softly."
            body="Dr. Shankar Datturao Desai is a Consultant Dermatologist at Manipal Hospitals, Malleshwaram, Bangalore. His work spans clinical dermatology, venereology, leprosy, laser surgery, scars, pigmentation, acne, infections, vitiligo surgery, and dermatological procedures."
          />
          <div className="grid gap-4">
            {[
              {
                icon: Award,
                title: "42 years in dermatology",
                text: "Long clinical exposure across generations of patients, technologies, treatment approaches, and dermatology practice standards."
              },
              {
                icon: BookOpenText,
                title: "JJM Davangere medical foundation",
                text: siteConfig.doctor.qualifications.join(" ")
              },
              {
                icon: ShieldCheck,
                title: "Karnataka Medical Council registration",
                text: siteConfig.doctor.registration
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title}>
                  <div className="border-t border-graphite/10 py-6 dark:border-pearl/10">
                    <Icon className="size-5 text-emerald dark:text-champagne" />
                    <h3 className="mt-5 text-2xl font-medium text-graphite dark:text-pearl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                      {item.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Care approach"
            title="A clinical philosophy built around clarity."
            align="center"
          />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {philosophyPillars.map((pillar, index) => (
              <ScrollReveal key={pillar.title} delay={index * 0.04}>
                <div className="min-h-[300px] border border-graphite/10 bg-pearl/66 p-7 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
                  <span className="text-xs uppercase tracking-[0.24em] text-emerald/70 dark:text-champagne/70">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 text-2xl font-medium text-graphite dark:text-pearl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                    {pillar.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Milestones"
            title="A measured journey through clinical practice and academic work."
            align="center"
          />
          <div className="mt-14">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="section-pad bg-graphite text-pearl dark:bg-[#0f0f0e]">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeading
            eyebrow="Memberships"
            title="Connected to dermatology's professional community."
            body="Professional memberships reflect a long-running commitment to dermatology, leprology, patient care, and specialist exchange."
            className="[&_h2]:text-pearl [&_div]:text-pearl/62"
          />
          <div className="grid gap-3">
            {memberships.map((membership) => (
              <div
                key={membership}
                className="border border-pearl/10 bg-pearl/8 p-5 text-sm leading-7 text-pearl/72 backdrop-blur-xl"
              >
                {membership}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
