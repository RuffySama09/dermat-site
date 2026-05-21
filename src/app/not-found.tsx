import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-cinematic-light px-6 text-center dark:bg-cinematic-dark">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-emerald/72 dark:text-champagne/72">
          404
        </p>
        <h1 className="mt-5 font-display text-6xl leading-none text-graphite dark:text-pearl">
          This page is not available.
        </h1>
        <p className="mt-6 text-base leading-8 text-graphite/62 dark:text-pearl/62">
          Return to the homepage or request a consultation.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild variant="secondary">
            <Link href="/">Home</Link>
          </Button>
          <Button asChild>
            <Link href="/contact">Book consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
