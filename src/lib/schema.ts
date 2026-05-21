import { articles, clinics, siteConfig, treatments } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

export function physicianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: siteConfig.doctor.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: absoluteUrl("/opengraph-image"),
    medicalSpecialty: "Dermatology",
    jobTitle: siteConfig.doctor.role,
    identifier: siteConfig.doctor.registration,
    knowsLanguage: siteConfig.doctor.languages,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jagadguru Jayadeva Murugarajendra Medical College, Davangere"
    },
    memberOf: [
      "Indian Association of Dermatologists, Venereologists and Leprologists",
      "Indian Association of Leprologists",
      "Indian Epilepsy Association",
      "Bangalore Dermatological Society"
    ].map((name) => ({
      "@type": "Organization",
      name
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: siteConfig.contact.city,
      addressRegion: siteConfig.contact.region,
      addressCountry: siteConfig.contact.country
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        opens: "10:00",
        closes: "19:00"
      }
    ],
    availableService: treatments.map((treatment) => ({
      "@type": "MedicalProcedure",
      name: treatment.title,
      description: treatment.summary
    }))
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Dermatology Consultation with Dr. Shankar Datturao Desai",
    url: siteConfig.url,
    medicalSpecialty: "Dermatology",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinics[0].address,
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560003",
      addressCountry: "IN"
    },
    openingHours: "Mo-Sa 10:00-19:00",
    priceRange: "$$",
    areaServed: ["Malleshwaram", "Bangalore", "Karnataka"]
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.doctor.name,
    url: siteConfig.url
  };
}

export function articleSchema(slug: string) {
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Person",
      name: siteConfig.doctor.name
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.doctor.name
    },
    mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`)
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What conditions does Dr. Desai treat?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dr. Desai treats acne, pigmentation, rashes, skin infections, benign skin lesions, scars, keloids, vitiligo-related concerns, laser hair removal needs, and dermatological surgery cases."
        }
      },
      {
        "@type": "Question",
        name: "How do I book an appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the appointment form on the website or contact Manipal Hospitals, Malleshwaram directly. Consultation hours are Monday to Saturday, 10:00 AM to 07:00 PM."
        }
      }
    ]
  };
}
