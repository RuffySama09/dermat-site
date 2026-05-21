import { defineField, defineType } from "sanity";

export const clinicInfo = defineType({
  name: "clinicInfo",
  title: "Clinic Info",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Clinic name",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string"
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "text",
      rows: 3
    }),
    defineField({
      name: "hours",
      title: "Hours",
      type: "string"
    }),
    defineField({
      name: "mapUrl",
      title: "Map URL",
      type: "url"
    }),
    defineField({
      name: "notes",
      title: "Notes",
      type: "text",
      rows: 3
    }),
    defineField({
      name: "primary",
      title: "Primary location",
      type: "boolean",
      initialValue: false
    })
  ]
});
