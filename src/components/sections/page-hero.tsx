import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  className
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden px-6 pb-20 pt-32 sm:pt-40 lg:pb-28",
        className
      )}
    >
      <div className="absolute inset-0 -z-10 bg-cinematic-light dark:bg-cinematic-dark" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.22] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,24,23,.08) 1px, transparent 1px), linear-gradient(0deg, rgba(25,24,23,.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px"
        }}
      />
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-emerald/72 dark:text-champagne/72">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.92] text-graphite dark:text-pearl sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-graphite/65 dark:text-pearl/65">
            {description}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
