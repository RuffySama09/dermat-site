import { bookingSteps, patientExperience, testimonials } from "@/content/site";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function PatientJourney() {
  return (
    <div className="grid gap-10">
      <div className="grid gap-4 md:grid-cols-4">
        {patientExperience.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.04}>
            <div className="luxury-surface min-h-[260px] rounded-lg border border-graphite/10 bg-pearl/66 p-6 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
              <span className="text-xs uppercase tracking-[0.24em] text-emerald/72 dark:text-champagne/72">
                0{index + 1}
              </span>
              <h3 className="mt-8 text-2xl font-medium text-graphite dark:text-pearl">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-graphite/62 dark:text-pearl/62">
                {item.text}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {bookingSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <ScrollReveal key={step.title} delay={index * 0.04}>
              <div className="luxury-surface rounded-lg bg-graphite p-6 text-pearl shadow-premium dark:bg-pearl dark:text-graphite">
                <Icon className="size-6 text-champagne dark:text-emerald" />
                <h3 className="mt-8 text-2xl font-medium">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-pearl/62 dark:text-graphite/62">
                  {step.text}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <ScrollReveal key={testimonial.quote} delay={index * 0.04}>
            <figure className="luxury-surface rounded-lg border border-graphite/10 bg-pearl/66 p-7 shadow-glass backdrop-blur-xl dark:border-pearl/10 dark:bg-pearl/7">
              <blockquote className="font-display text-3xl leading-tight text-graphite dark:text-pearl">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-8 text-xs uppercase tracking-[0.22em] text-graphite/45 dark:text-pearl/45">
                {testimonial.name} / {testimonial.context}
              </figcaption>
            </figure>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
