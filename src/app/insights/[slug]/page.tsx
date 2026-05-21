import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { articles, siteConfig } from "@/content/site";
import { articleSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return createMetadata({
      title: "Insight",
      path: "/insights"
    });
  }

  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: [article.category]
  });
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const schema = articleSchema(article.slug);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <article className="relative overflow-hidden bg-cinematic-light px-6 pb-24 pt-32 dark:bg-cinematic-dark sm:pt-40">
        <div className="mx-auto max-w-4xl">
          <Button asChild variant="secondary" size="sm">
            <Link href="/insights">
              <ArrowLeft className="size-4" />
              Insights
            </Link>
          </Button>
          <p className="mt-10 text-xs uppercase tracking-[0.28em] text-emerald/72 dark:text-champagne/72">
            {article.category} / {article.readTime}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[0.94] text-graphite dark:text-pearl sm:text-7xl">
            {article.title}
          </h1>
          <p className="mt-8 flex items-center gap-2 text-sm text-graphite/52 dark:text-pearl/52">
            <CalendarDays className="size-4" />
            {formatDate(article.date)}
          </p>
          <p className="mt-8 text-xl leading-9 text-graphite/68 dark:text-pearl/68">
            {article.excerpt}
          </p>
        </div>
      </article>

      <section className="bg-pearl px-6 py-20 dark:bg-graphite">
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-7 text-lg leading-9 text-graphite/70 dark:text-pearl/70">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-14 border-t border-graphite/10 pt-8 dark:border-pearl/10">
            <p className="text-sm leading-7 text-graphite/58 dark:text-pearl/58">
              Medical content by {siteConfig.doctor.name}. This article is
              educational and does not replace an in-person dermatology
              consultation.
            </p>
            <Button asChild className="mt-8">
              <Link href="/contact#appointment-form">
                Request consultation
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
