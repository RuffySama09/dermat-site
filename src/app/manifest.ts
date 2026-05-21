import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Shankar Datturao Desai",
    short_name: "Dr. Desai Dermatology",
    description:
      "Premium personal professional website for Dr. Shankar Datturao Desai, Consultant Dermatologist in Bangalore.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f2e9",
    theme_color: "#191817",
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable"
      }
    ]
  };
}
