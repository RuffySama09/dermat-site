import { defineField, defineType } from "sanity";

export const treatment = defineType({
  name: "treatment",
  title: "Treatment",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string"
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3
    }),
    defineField({
      name: "details",
      title: "Details",
      type: "text",
      rows: 5
    }),
    defineField({
      name: "cues",
      title: "Cues",
      type: "array",
      of: [{ type: "string" }]
    }),
    defineField({
      name: "orderRank",
      title: "Order",
      type: "number"
    })
  ]
});
