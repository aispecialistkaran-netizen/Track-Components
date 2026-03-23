import { Target } from "lucide-react";

export function CoreValues() {
  const values = [
    "To be a financially strong, technology-led organization.",
    "To create an engaging and diverse work environment.",
    "Be a responsible corporate citizen focused on sustainability.",
    "Lead the automotive industry with advanced products.",
    "Set benchmarks in innovation and manufacturing quality.",
    "Remain focused on automotive excellence."
  ];

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Content side */}
          <div className="animate-slide-up order-2 lg:order-1">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1] text-neutral-900 dark:text-white">
              Some of Our <br className="hidden sm:block" />
              <span className="text-primary drop-shadow-sm">Core Values</span>
            </h2>
            
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-10 leading-relaxed font-medium border-l-4 border-primary pl-4">
              Track Components Ltd. is an <strong className="text-neutral-900 dark:text-white font-bold">ISO 9001:2008 certified</strong> company established in 2002.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {values.map((v, i) => (
                <div key={i} className="flex items-start group">
                  <div className="bg-primary/10 rounded-full p-2.5 mr-4 shrink-0 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(234,88,12,0.4)]">
                    <Target className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <p className="text-sm lg:text-base text-neutral-700 dark:text-neutral-300 font-medium leading-snug pt-1">{v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Map Side */}
          <div className="relative h-[400px] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-white/10 group animate-slide-up order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-black/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-neutral-200 dark:border-neutral-800 pointer-events-none">
              <span className="text-sm font-bold text-neutral-900 dark:text-white flex items-center">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2"></span>
                 Headquarters & Facilities
              </span>
            </div>
             <iframe 
               title="Track Components Location"
               width="100%" 
               height="100%" 
               style={{ border: 0 }}
               scrolling="no" 
               loading="lazy"
               src="https://maps.google.com/maps?q=28.4164096,77.0473984&t=&z=11&ie=UTF8&iwloc=&output=embed"
               className="grayscale-[0.5] dark:grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 w-full h-full"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none rounded-3xl ring-1 ring-inset ring-black/10 dark:ring-white/10 z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
