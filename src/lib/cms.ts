import {
  articles,
  clinics,
  testimonials,
  treatments
} from "@/content/site";
import { hasSanityConfig, sanityClient } from "@/sanity/client";
import {
  articlesQuery,
  clinicInfoQuery,
  testimonialsQuery,
  treatmentsQuery
} from "@/sanity/queries";

type Article = (typeof articles)[number];
type Clinic = (typeof clinics)[number];
type Testimonial = (typeof testimonials)[number];
type Treatment = (typeof treatments)[number];
type PortableTextBlock = {
  children?: Array<{ text?: string }>;
};

async function fetchWithFallback<T>(query: string, fallback: T): Promise<T> {
  if (!hasSanityConfig) {
    return fallback;
  }

  try {
    const data = await sanityClient.fetch<T>(query, {}, { next: { revalidate: 300 } });
    if (Array.isArray(data) && data.length === 0) {
      return fallback;
    }
    return data || fallback;
  } catch {
    return fallback;
  }
}

export async function getArticles(): Promise<Article[]> {
  const data = await fetchWithFallback<Article[]>(articlesQuery, articles);
  return data.map((article) => ({
    ...article,
    body: normalizeBody(article.body)
  }));
}

export async function getTreatments(): Promise<Treatment[]> {
  const data = await fetchWithFallback<Treatment[]>(treatmentsQuery, treatments);
  return data.map((item) => {
    const fallback =
      treatments.find((treatment) => treatment.slug === item.slug) ||
      treatments[0];

    return {
      ...fallback,
      ...item,
      icon: fallback.icon,
      cues: item.cues?.length ? item.cues : fallback.cues
    };
  });
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return fetchWithFallback<Testimonial[]>(testimonialsQuery, testimonials);
}

export async function getClinics(): Promise<Clinic[]> {
  const data = await fetchWithFallback<Clinic[]>(clinicInfoQuery, clinics);
  return data.map((item) => {
    const fallback =
      clinics.find((clinic) => clinic.name === item.name) || clinics[0];

    return {
      ...fallback,
      ...item,
      icon: fallback.icon
    };
  });
}

function normalizeBody(body: unknown): string[] {
  if (Array.isArray(body) && body.every((item) => typeof item === "string")) {
    return body;
  }

  if (Array.isArray(body)) {
    const paragraphs = body
      .map((block: PortableTextBlock) =>
        block.children?.map((child) => child.text || "").join("")
      )
      .filter((paragraph): paragraph is string => Boolean(paragraph));

    if (paragraphs.length) {
      return paragraphs;
    }
  }

  return articles[0].body;
}
