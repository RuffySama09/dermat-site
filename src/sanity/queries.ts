import { groq } from "next-sanity";

export const articlesQuery = groq`*[_type == "article"] | order(date desc) {
  title,
  "slug": slug.current,
  category,
  excerpt,
  readTime,
  date,
  body
}`;

export const treatmentsQuery = groq`*[_type == "treatment"] | order(orderRank asc) {
  title,
  "slug": slug.current,
  eyebrow,
  summary,
  details,
  cues
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc) {
  quote,
  name,
  context
}`;

export const clinicInfoQuery = groq`*[_type == "clinicInfo"] | order(primary desc) {
  name,
  type,
  address,
  hours,
  mapUrl,
  notes,
  primary
}`;
