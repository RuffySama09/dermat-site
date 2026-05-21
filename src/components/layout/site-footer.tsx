import Link from "next/link";
import { navItems, siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-graphite/10 bg-graphite text-pearl dark:border-pearl/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-pearl/42">
            Personal professional brand
          </p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
            Dermatology shaped by experience, restraint, and care.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-pearl/62">
            {siteConfig.doctor.name} is a Consultant Dermatologist with 42 years
            of clinical experience. Consultation is currently focused at Manipal
            Hospitals, Malleshwaram, Bangalore.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-pearl/42">
            Explore
          </p>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-pearl/64 transition hover:text-pearl"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-pearl/42">
            Consultation
          </p>
          <p className="mt-5 text-sm leading-7 text-pearl/64">
            {siteConfig.contact.address}
          </p>
          <p className="mt-4 text-sm leading-7 text-pearl/64">
            {siteConfig.contact.hours}
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full border border-pearl/14 px-5 py-3 text-sm font-medium text-pearl transition hover:border-champagne/50 hover:text-champagne"
          >
            Request appointment
          </Link>
        </div>
      </div>
      <div className="border-t border-pearl/10 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-pearl/42 sm:flex-row sm:items-center sm:justify-between">
          <span>
            (c) {new Date().getFullYear()} {siteConfig.doctor.name}. All rights
            reserved.
          </span>
          <span>Medical information is for education and does not replace consultation.</span>
        </div>
      </div>
    </footer>
  );
}
