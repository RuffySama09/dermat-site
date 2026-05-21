# Architecture

## Overview

This is a Next.js App Router project for a premium personal dermatology brand website. The project uses static-first rendering for marketing and content pages, a lightweight serverless API for appointment requests, Sanity CMS schemas for future editing, and local fallback content for deterministic builds.

## System Diagram

```mermaid
flowchart TD
  User["Patient browser"] --> Next["Next.js App Router"]
  Next --> Pages["Static and SSG pages"]
  Next --> API["/api/appointment"]
  Pages --> Content["src/content/site.ts fallback content"]
  Pages --> CMS["Sanity CMS optional"]
  API --> Intake["Future email/CRM/Sanity integration"]
  Next --> SEO["Metadata, sitemap, robots, JSON-LD"]
  Next --> Assets["public/ visual assets"]
```

## Source Layout

- `src/app`: routes, layouts, API routes, sitemap, robots, OpenGraph image, manifest, loading state.
- `src/components`: reusable UI, layout, section, animation, and SEO components.
- `src/content`: local content source for doctor profile, treatments, clinics, FAQs, and articles.
- `src/lib`: shared helpers for CMS fallback, schema markup, SEO, and utility functions.
- `src/sanity`: Sanity client configuration, GROQ queries, and schema types.
- `tests`: machine-verifiable unit and integration checks.
- `docs`: operational and architectural knowledge.

## Rendering Strategy

- Static pages for primary marketing routes.
- SSG for article detail routes.
- Dynamic route for `/api/appointment`.
- Dynamic Sanity Studio route at `/studio`.
- Edge OpenGraph image route.

## Design System

The UI uses restrained luxury materials: warm ivory, pearl, graphite, muted sage, champagne, and subtle clinical depth. Cards stay at a small radius, while atmosphere is carried through spacing, typography, opacity, glass layers, and slow motion.

## Motion Strategy

- Framer Motion for reveal, transitions, and component interactions.
- GSAP only for the hero lightfield.
- Lenis for smooth scrolling, softened on touch devices.
- Reduced-motion support through `useReducedMotion` and CSS media queries.

## Data Flow

Local fallback content is the source of truth unless Sanity environment variables are configured. CMS fetch helpers return fallback data if Sanity is unavailable or empty.

## SEO

SEO is implemented through:

- route metadata
- OpenGraph image route
- `sitemap.ts`
- `robots.ts`
- Physician, MedicalClinic, WebSite, FAQ, and Article JSON-LD
- semantic page structure
