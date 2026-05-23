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
        "relative overflow-hidden px-6 pb-20 pt-32 sm:pt-40 lg:pb-28 bg-ivory",
        className
      )}
    >
      <div className="absolute inset-0 -z-10 bg-ivory" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(26,26,26,.08) 1px, transparent 1px), linear-gradient(0deg, rgba(26,26,26,.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px"
        }}
      />
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold/72">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.92] text-charcoal sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-charcoal/65">
            {description}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
