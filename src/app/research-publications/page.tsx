import type { Metadata } from "next";
import { BookOpenText, Globe2, Microscope } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { memberships } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Research & Publications",
  path: "/research-publications",
  description:
    "Research and academic contributions by Dr. Shankar Datturao Desai, including dermatology publications, international paper presentations, and studies on Interferons in Herpes and Psoriasis."
});

export default function ResearchPublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Publications"
        title="Academic curiosity held inside clinical discipline."
        description="The research story is presented with restraint: dermatology articles, international paper presentations, and focused studies on Interferons in Herpes and Psoriasis."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell grid gap-4 lg:grid-cols-3">
          {[
            {
              icon: BookOpenText,
              title: "Published dermatology articles",
              text: "A body of academic writing across dermatology topics, supporting patient care with evidence-informed thinking."
            },
            {
              icon: Globe2,
              title: "International paper presentations",
              text: "Professional exchange beyond local practice, reflecting long-term involvement in dermatology discourse."
            },
            {
              icon: Microscope,
              title: "Interferons in Herpes and Psoriasis",
              text: "Conducted studies exploring Interferons in Herpes and Psoriasis, linking clinical dermatology with research inquiry."
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <article className="min-h-[360px] border border-graphite/10 bg-pearl/68 p-7 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
                  <Icon className="size-7 text-emerald dark:text-champagne" />
                  <h2 className="mt-10 text-3xl font-medium leading-tight text-graphite dark:text-pearl">
                    {item.title}
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                    {item.text}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-graphite text-pearl dark:bg-[#0f0f0e]">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Professional memberships"
            title="A specialist network built over decades."
            body="Memberships support professional continuity and exchange across dermatology, leprology, patient communities, and Bangalore's specialist ecosystem."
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
