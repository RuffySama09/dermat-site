"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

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
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-4 transition-all duration-500",
          scrolled
            ? "border-graphite/10 bg-pearl/78 shadow-glass backdrop-blur-2xl dark:border-pearl/10 dark:bg-graphite/72"
            : "border-transparent bg-transparent"
        )}
      >
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-graphite/10 bg-pearl/70 text-sm font-semibold text-graphite shadow-sm transition group-hover:border-emerald/30 dark:border-pearl/12 dark:bg-pearl/8 dark:text-pearl">
            SD
          </span>
          <span className="hidden leading-none sm:block">
            <span className="block text-sm font-semibold text-graphite dark:text-pearl">
              Dr. Shankar Desai
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-graphite/45 dark:text-pearl/45">
              Consultant Dermatologist
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-xs font-medium text-graphite/62 transition hover:bg-graphite/5 hover:text-graphite dark:text-pearl/62 dark:hover:bg-pearl/8 dark:hover:text-pearl",
                pathname === item.href &&
                  "bg-graphite/7 text-graphite dark:bg-pearl/10 dark:text-pearl"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex" size="sm">
            <Link href="/contact">
              <CalendarDays className="size-4" />
              Book
            </Link>
          </Button>
          <Button
            aria-label="Open menu"
            variant="icon"
            size="icon"
            onClick={() => setOpen((value) => !value)}
            className="xl:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(12px)" }}
            transition={{ duration: 0.28 }}
            className="mx-auto mt-3 max-h-[calc(100svh-6rem)] max-w-7xl overflow-y-auto rounded-lg border border-graphite/10 bg-pearl/92 p-3 shadow-premium backdrop-blur-2xl dark:border-pearl/10 dark:bg-graphite/92 xl:hidden"
          >
            <nav className="grid gap-1" aria-label="Mobile primary">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: index * 0.025 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-lg px-4 py-3 text-sm font-medium text-graphite/70 transition hover:bg-graphite/5 dark:text-pearl/70 dark:hover:bg-pearl/8",
                      pathname === item.href &&
                        "bg-graphite text-pearl dark:bg-pearl dark:text-graphite"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
