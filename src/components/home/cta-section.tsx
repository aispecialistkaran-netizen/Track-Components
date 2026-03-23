import { Truck } from "lucide-react";

export function CtaSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 bg-primary/20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-neutral-950 to-neutral-950"></div>
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl p-8 md:p-12 text-center shadow-[0_0_50px_rgba(234,88,12,0.15)]">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-[1.1]">Ready to Scale Your Production?</h2>
          <p className="text-neutral-300 md:text-lg mb-8">
            Partner with Track Components Limited for precision engineering and high-volume BIW assemblies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="group relative overflow-hidden inline-flex h-12 items-center justify-center rounded-md bg-white text-neutral-950 px-8 text-sm font-bold shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <span className="absolute left-0 top-0 bottom-0 w-0 bg-neutral-200 transition-all duration-500 ease-out group-hover:w-full"></span>
              <span className="relative z-10 transition-colors duration-300">Contact Engineering</span>
            </a>
            <a href="/plants" className="group relative overflow-hidden inline-flex h-12 items-center justify-center rounded-md border border-white/20 bg-transparent px-8 text-sm font-medium text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <span className="absolute left-0 top-0 bottom-0 w-0 bg-white/10 transition-all duration-500 ease-out group-hover:w-full"></span>
              <span className="relative z-10 flex items-center">
                Explore Our Plants
                <Truck className="ml-2 h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
