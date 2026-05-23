"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "glass-nav py-3" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-charcoal text-ivory flex items-center justify-center font-display text-xl font-bold transition-transform group-hover:scale-110">
            SD
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-none">Dr. Shankar Desai</span>
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold">Consultant Dermatologist</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-8">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold relative group",
                pathname === item.href ? "text-gold" : "text-charcoal/70"
              )}
            >
              {item.label}
              <span className={cn(
                "absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gold transition-all duration-300 -translate-x-1/2 group-hover:w-full",
                pathname === item.href ? "w-full" : ""
              )} />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden xl:block">
          <Link
            href="/contact"
            className="px-8 py-3 bg-gold text-ivory rounded-full text-sm font-semibold transition-all hover:bg-gold/90 hover:scale-105 active:scale-95 shadow-lg shadow-gold/20"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden p-2 text-charcoal"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-ivory flex flex-col items-center justify-center gap-8 xl:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-3xl font-display font-bold transition-colors",
                  pathname === item.href ? "text-gold" : "text-charcoal"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 px-10 py-4 bg-gold text-ivory rounded-full text-lg font-semibold"
            >
              Book Consultation
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
