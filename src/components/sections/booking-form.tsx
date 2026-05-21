"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, MessageCircle, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { appointmentReasons, siteConfig } from "@/content/site";
import { getWhatsAppHref } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PremiumSelect } from "@/components/ui/premium-select";
import { Textarea } from "@/components/ui/textarea";

const reasonOptions = appointmentReasons.map((item) => ({
  label: item,
  value: item
}));

const timeOptions = [
  "Morning, 10:00 AM - 01:00 PM",
  "Afternoon, 01:00 PM - 04:00 PM",
  "Evening, 04:00 PM - 07:00 PM"
].map((item) => ({ label: item, value: item }));

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reason, setReason] = useState(appointmentReasons[0]);
  const [time, setTime] = useState(timeOptions[0].value);
  const whatsappHref = useMemo(
    () =>
      getWhatsAppHref(
        `Hello, I would like to request an appointment with Dr. Shankar Desai for ${reason}.`
      ),
    [reason]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
      form.reset();
      setReason(appointmentReasons[0]);
      setTime(timeOptions[0].value);
      window.setTimeout(() => setSubmitted(false), 5200);
    } catch {
      setError("Please check the details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      id="appointment-form"
      className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]"
    >
      <div className="rounded-lg bg-graphite p-7 text-pearl dark:bg-pearl dark:text-graphite">
        <CalendarCheck className="size-8 text-champagne dark:text-emerald" />
        <h3 className="mt-8 font-display text-4xl leading-none">
          Request a consultation
        </h3>
        <p className="mt-5 text-sm leading-7 text-pearl/64 dark:text-graphite/64">
          Primary location: Manipal Hospitals, Malleshwaram. Consultation hours:
          Monday to Saturday, 10:00 AM - 07:00 PM.
        </p>
        <div className="mt-8 rounded-lg border border-pearl/12 p-5 text-sm leading-7 dark:border-graphite/10">
          {siteConfig.contact.address}
        </div>
        <Button
          asChild
          variant="secondary"
          className="mt-6 border-pearl/14 bg-pearl/8 text-pearl hover:bg-pearl/14 dark:border-graphite/10 dark:bg-graphite/5 dark:text-graphite"
        >
          <a href={whatsappHref || "#appointment-form"}>
            <MessageCircle className="size-4" />
            WhatsApp request
          </a>
        </Button>
      </div>

      <form onSubmit={onSubmit} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field-focus grid gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="Your name" required />
          </div>
          <div className="field-focus grid gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              name="phone"
              placeholder="Mobile number"
              inputMode="tel"
              pattern="[0-9+\-\s()]{7,}"
              required
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field-focus grid gap-2">
            <Label htmlFor="reason">Concern</Label>
            <PremiumSelect
              id="reason"
              name="reason"
              value={reason}
              onChange={setReason}
              options={reasonOptions}
            />
          </div>
          <div className="field-focus grid gap-2">
            <Label htmlFor="time">Preferred time</Label>
            <PremiumSelect
              id="time"
              name="time"
              value={time}
              onChange={setTime}
              options={timeOptions}
            />
          </div>
        </div>

        <div className="field-focus grid gap-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Briefly describe the concern, duration, and preferred appointment day."
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" disabled={isSubmitting}>
            <Send className="size-4" />
            {isSubmitting ? "Sending" : "Send request"}
          </Button>
          <p className="text-xs leading-6 text-graphite/48 dark:text-pearl/48">
            Final appointment timing is confirmed by the clinic before visiting.
          </p>
        </div>

        <AnimatePresence>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-lg border border-emerald/20 bg-emerald/10 px-4 py-3 text-sm font-medium text-emerald dark:border-champagne/20 dark:bg-champagne/10 dark:text-champagne"
            >
              Appointment request received. Please keep your phone available for
              confirmation.
            </motion.div>
          ) : null}
          {error ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-lg border border-clay/20 bg-clay/10 px-4 py-3 text-sm font-medium text-clay dark:border-champagne/20 dark:bg-champagne/10 dark:text-champagne"
            >
              {error}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </form>
    </div>
  );
}
