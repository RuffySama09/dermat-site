export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-ivory/92 backdrop-blur-xl dark:bg-graphite/92">
      <div className="w-[min(280px,70vw)]">
        <div className="h-px overflow-hidden bg-graphite/10 dark:bg-pearl/10">
          <div className="h-full w-1/2 animate-border-trace bg-gradient-to-r from-transparent via-emerald to-transparent dark:via-champagne" />
        </div>
        <p className="mt-5 text-center text-xs uppercase tracking-[0.28em] text-graphite/45 dark:text-pearl/45">
          Preparing consultation experience
        </p>
      </div>
    </div>
  );
}
