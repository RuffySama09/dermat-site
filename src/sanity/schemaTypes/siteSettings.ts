import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "appointmentPhone",
      title: "Appointment phone",
      type: "string"
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp number",
      type: "string"
    }),
    defineField({
      name: "consultationHours",
      title: "Consultation hours",
      type: "string"
    }),
    defineField({
      name: "announcement",
      title: "Announcement",
      type: "text",
      rows: 2
    })
  ]
});
