import type { Metadata } from "next";
import { ArticleCard } from "@/components/sections/article-card";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { articles } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Insights & Articles",
  path: "/insights",
  description:
    "Editorial dermatology insights on skin health, CO2 laser treatments, scar recovery, pigmentation, acne science, vitiligo surgery, and preventive dermatology."
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights / Articles"
        title="A dermatology editorial system with clarity and restraint."
        description="Patient education presented like a premium editorial journal: precise, calm, readable, and useful before consultation."
      />

      <section className="section-pad bg-pearl dark:bg-graphite">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Library"
            title="Skin health, procedure science, and prevention."
            body="Articles are local by default and CMS-editable through Sanity when connected."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
