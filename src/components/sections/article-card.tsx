import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

type ArticleCardProps = {
  article: {
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    readTime: string;
    date: string;
  };
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="luxury-surface group grid min-h-[360px] rounded-lg border border-charcoal/10 bg-ivory p-6 shadow-glass backdrop-blur-xl transition hover:-translate-y-1 hover:border-gold/30"
    >
      <div>
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-charcoal/42">
          <span>{article.category}</span>
          <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <h3 className="mt-8 font-display text-4xl leading-[0.98] text-charcoal">
          {article.title}
        </h3>
      </div>
      <div className="self-end">
        <p className="text-sm leading-7 text-charcoal/60">
          {article.excerpt}
        </p>
        <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-charcoal/42">
          <span>{formatDate(article.date)}</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
