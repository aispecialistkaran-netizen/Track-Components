export function StatsStrip() {
  return (
    <section className="border-y border-neutral-200 dark:border-white/5 bg-white dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-neutral-200 dark:divide-white/5">
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-4xl font-bold font-mono tracking-tighter text-neutral-900 dark:text-white">20+</span>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Years Excellence</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-4xl font-bold font-mono tracking-tighter text-neutral-900 dark:text-white">ISO/TS</span>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Certified Quality</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-4xl font-bold font-mono tracking-tighter text-neutral-900 dark:text-white">7 Units</span>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Advanced Manufacturing</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-4xl font-bold font-mono tracking-tighter text-neutral-900 dark:text-white">Tier-1</span>
            <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">OEM Partners</span>
          </div>
        </div>
      </div>
    </section>
  );
}
