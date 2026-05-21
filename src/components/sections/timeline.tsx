import { timeline } from "@/content/site";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function Timeline() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-emerald/35 to-transparent dark:via-champagne/35 sm:block" />
      <div className="grid gap-6">
        {timeline.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.04}>
            <div className="luxury-surface grid gap-5 rounded-lg border border-graphite/10 bg-pearl/58 p-6 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7 sm:grid-cols-[140px_1fr] sm:pl-12">
              <span className="text-xs font-medium uppercase tracking-[0.28em] text-emerald/70 dark:text-champagne/70">
                {item.year}
              </span>
              <div>
                <h3 className="text-2xl font-medium text-graphite dark:text-pearl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                  {item.text}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
