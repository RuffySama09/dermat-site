"use client";

import { CalendarDays, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { getWhatsAppHref } from "@/lib/utils";

export function FloatingAppointment() {
  const whatsappHref = useMemo(
    () =>
      getWhatsAppHref(
        "Hello, I would like to request a dermatology appointment with Dr. Shankar Desai at Manipal Hospitals Malleshwaram."
      ),
    []
  );

  return (
    <div
      className="fixed left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-graphite/10 bg-pearl/82 p-2 shadow-premium backdrop-blur-2xl dark:border-pearl/10 dark:bg-graphite/82 sm:left-auto sm:right-5 sm:translate-x-0"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/contact#appointment-form"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-graphite px-4 text-sm font-medium text-pearl transition hover:bg-emerald dark:bg-pearl dark:text-graphite dark:hover:bg-champagne"
      >
        <CalendarDays className="size-4" />
        Book
      </Link>
      <Link
        href={whatsappHref || "/contact#appointment-form"}
        aria-label="WhatsApp appointment request"
        className="grid size-11 place-items-center rounded-full border border-graphite/10 text-graphite transition hover:border-emerald/30 hover:bg-emerald/10 dark:border-pearl/12 dark:text-pearl dark:hover:bg-pearl/10"
      >
        <MessageCircle className="size-4" />
      </Link>
    </div>
  );
}
