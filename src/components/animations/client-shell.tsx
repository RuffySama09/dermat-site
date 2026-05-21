"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ClientShell() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lenis = new Lenis({
      duration: isCoarsePointer ? 0.72 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !isCoarsePointer
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handleMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "auto";
  }, [pathname]);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const value = scrollable > 0 ? window.scrollY / scrollable : 0;
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[95] h-px origin-left bg-gradient-to-r from-emerald via-champagne to-sage opacity-80"
        ref={progressRef}
        style={{ transform: "scaleX(0)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[87] animate-ambient-drift opacity-35 mix-blend-soft-light dark:opacity-45"
        style={{
          background:
            "linear-gradient(112deg, transparent 0%, rgba(199,171,119,0.22) 36%, transparent 58%), linear-gradient(24deg, rgba(54,95,80,0.18), transparent 44%, rgba(174,185,189,0.12))"
        }}
      />
      <div
        aria-hidden="true"
        ref={cursorRef}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[90] hidden size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-700 lg:block",
          mounted && "opacity-35"
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(199,171,119,0.34), rgba(140,157,141,0.14) 40%, transparent 70%)"
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[89] mix-blend-soft-light opacity-[0.07]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.52'/%3E%3C/svg%3E\")"
        }}
      />
    </>
  );
}
