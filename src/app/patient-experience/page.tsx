import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { PatientJourney } from "@/components/sections/patient-journey";
import { SectionHeading } from "@/components/sections/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Patient Experience",
  path: "/patient-experience",
  description:
    "Patient experience with Dr. Shankar Desai: accurate diagnosis, empathetic treatment, personal attention, minimal waiting time, fast-tracked services, and multilingual communication."
});

export default function PatientExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Patient Experience"
        title="A consultation experience designed around calm confidence."
        description="This page translates reputation into interface: empathy, accurate diagnosis, multilingual care, personal attention, minimal waiting, and clean next steps."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Trust architecture"
            title="The details patients remember."
            body="The best patient experience is often quiet: the right question, the right explanation, the right pace, and the right follow-up."
            align="center"
          />
          <div className="mt-14">
            <PatientJourney />
          </div>
        </div>
      </section>
    </>
  );
}
