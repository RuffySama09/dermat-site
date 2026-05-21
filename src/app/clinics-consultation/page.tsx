import type { Metadata } from "next";
import { BookingForm } from "@/components/sections/booking-form";
import { ClinicMap } from "@/components/sections/clinic-map";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Clinics & Consultation",
  path: "/clinics-consultation",
  description:
    "Clinic and consultation information for Dr. Shankar Datturao Desai at Manipal Hospitals, Malleshwaram, Bangalore. Monday to Saturday, 10:00 AM to 07:00 PM."
});

export default function ClinicsConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Clinics & Consultation"
        title="A clear path to the right consultation."
        description="Primary consultation is at Manipal Hospitals, Malleshwaram, Bangalore. Associated hospital references are included with a note to verify current availability before visiting."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <ClinicMap />
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Booking"
            title="Request an appointment without friction."
            body="Choose a concern, preferred time window, and message. The form is ready to connect to a production intake service."
          />
          <div className="mt-12">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
