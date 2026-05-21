import type { Metadata } from "next";
import { BookingForm } from "@/components/sections/booking-form";
import { ClinicMap } from "@/components/sections/clinic-map";
import { PageHero } from "@/components/sections/page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact & Appointment Booking",
  path: "/contact",
  description:
    "Book an appointment with Dr. Shankar Datturao Desai, Consultant Dermatologist at Manipal Hospitals, Malleshwaram, Bangalore."
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Appointment Booking"
        title="A frictionless path to dermatology care."
        description="Request a consultation, choose a preferred time window, and get clear location details for Manipal Hospitals, Malleshwaram."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <BookingForm />
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-[#141312]">
        <div className="section-shell">
          <ClinicMap />
        </div>
      </section>
    </>
  );
}
