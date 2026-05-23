import Link from "next/link";
import { navItems, siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-ivory py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-gold text-ivory flex items-center justify-center font-display text-2xl font-bold">
                SD
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold leading-none">Dr. Shankar Desai</span>
                <span className="text-xs uppercase tracking-widest text-gold/80 font-semibold">Consultant Dermatologist</span>
              </div>
            </Link>
            <p className="text-ivory/60 text-sm leading-relaxed max-w-xs">
              42 years of clinical judgment in skin disease, laser surgery, and dermatological procedures. Rooted in experience, precision, and trust.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-lg font-bold text-gold">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-ivory/60 hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-lg font-bold text-gold">Contact Info</h4>
            <div className="flex flex-col gap-4 text-sm text-ivory/60">
              <p>
                {siteConfig.contact.address}
              </p>
              <p>{siteConfig.contact.hours}</p>
              <p>KMC Reg. No. {siteConfig.doctor.registration}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-ivory/40">
          <p>© {new Date().getFullYear()} {siteConfig.doctor.name}. All rights reserved.</p>
          <p className="text-center md:text-right">
            Medical Disclaimer: Information on this site is for educational purposes and does not constitute medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
