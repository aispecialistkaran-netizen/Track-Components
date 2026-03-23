import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function WeServe() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-neutral-100 dark:bg-[#0a0a0a]">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 dark:bg-primary/20 blur-[120px] pointer-events-none rounded-full transform translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-white/50 dark:bg-white/5 blur-[100px] pointer-events-none rounded-full transform -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="flex flex-col items-start animate-slide-up">
            <div className="inline-flex items-center rounded-full border border-neutral-200 dark:border-white/20 bg-white/50 dark:bg-white/10 backdrop-blur-md px-3 py-1 text-sm font-medium text-neutral-800 dark:text-white mb-6 shadow-sm">
              Global OEM Partner
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] pb-4 text-neutral-900 dark:text-white">
              We Serve <br className="hidden sm:block" />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(234,88,12,0.2)] dark:drop-shadow-[0_0_15px_rgba(234,88,12,0.4)]">Automotive Sector</span>
            </h2>
            
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium mb-10 max-w-xl">
              With a strong focus on excellence, striving to establish ourselves as one of India's leading automobile component manufacturers and a trusted partner for four-wheeler OEMs in domestic and international markets.
            </p>
            
            <Link 
              href="/plants"
              className="group relative overflow-hidden inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-white shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(234,88,12,0.6)]"
            >
              <span className="relative z-10 flex items-center">
                Discover Our Network
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          {/* Image Node */}
          <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full aspect-[4/3] lg:aspect-square flex items-center justify-center">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img 
                 src="https://www.trackcomponentsltd.com/images/call-to-action/VERVE_LATEST.png" 
                 alt="Automotive Sector" 
                 className="w-full h-auto max-w-[600px] object-contain drop-shadow-2xl z-10 transition-transform duration-700 hover:scale-105 hover:-translate-y-2"
               />
               
               {/* Decorative structural ring behind PNG */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] aspect-square rounded-full border border-neutral-300 dark:border-white/10 bg-gradient-to-tr from-white/40 dark:from-white/5 to-transparent z-0 shadow-inner"></div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
