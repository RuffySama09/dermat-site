import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { BookingForm } from "@/components/sections/booking-form";
import { faqSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  path: "/faq",
  description:
    "Frequently asked questions about dermatology consultation, CO2 laser scar treatment, recovery, languages, booking, and treatment scope with Dr. Shankar Desai."
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <PageHero
        eyebrow="FAQ"
        title="Clear answers before consultation."
        description="A premium accordion system for common questions about treatments, laser care, recovery, languages, consultation flow, and booking."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Practical information, kept simple."
            body="For diagnosis or treatment decisions, an in-person dermatology evaluation is still essential."
          />
          <FaqList />
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
