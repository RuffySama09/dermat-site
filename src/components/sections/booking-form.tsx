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
      <div className="rounded-lg bg-charcoal p-7 text-ivory">
        <CalendarCheck className="size-8 text-gold" />
        <h3 className="mt-8 font-display text-4xl leading-none">
          Request a consultation
        </h3>
        <p className="mt-5 text-sm leading-7 text-ivory/64">
          Primary location: Manipal Hospitals, Malleshwaram. Consultation hours:
          Monday to Saturday, 10:00 AM - 07:00 PM.
        </p>
        <div className="mt-8 rounded-lg border border-gold/20 p-5 text-sm leading-7">
          {siteConfig.contact.address}
        </div>
        <Button
          asChild
          variant="secondary"
          className="mt-6 border-gold/30 bg-gold/10 text-ivory hover:bg-gold/20"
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
          <Button type="submit" size="lg" disabled={isSubmitting} className="bg-gold text-ivory hover:bg-gold/90">
            <Send className="size-4" />
            {isSubmitting ? "Sending" : "Send request"}
          </Button>
          <p className="text-xs leading-6 text-charcoal/48">
            Final appointment timing is confirmed by the clinic before visiting.
          </p>
        </div>

        <AnimatePresence>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-lg border border-sage/20 bg-sage/10 px-4 py-3 text-sm font-medium text-sage"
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
              className="rounded-lg border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-medium text-gold"
            >
              {error}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </form>
    </div>
  );
}
