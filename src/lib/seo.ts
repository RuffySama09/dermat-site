import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

type SeoConfig = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = "/opengraph-image",
  keywords = []
}: SeoConfig = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.doctor.name}`
    : `${siteConfig.doctor.name} | ${siteConfig.title}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageTitle,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: absoluteUrl(path)
    },
    openGraph: {
      type: "website",
      title: pageTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.doctor.name,
      locale: "en_IN",
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: siteConfig.doctor.name
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [absoluteUrl(image)]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}
