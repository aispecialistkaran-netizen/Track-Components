"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";

export function EngineeringPrecision() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const interval = setInterval(() => {
      // Only auto-scroll on mobile (where the container is actually a scrollable row)
      if (window.innerWidth >= 768) return;

      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      
      // If we're at the very end of the scroll container, reset to the first card
      if (scroller.scrollLeft >= maxScroll - 10) {
        scroller.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        // Scroll right by 85% of screen width (approximate width of one mobile card). 
        // Our CSS snap-mandatory container will handle perfectly snapping it to center.
        scroller.scrollBy({ left: window.innerWidth * 0.85, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="capabilities" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-neutral-100 via-orange-100/60 to-white dark:from-black dark:via-orange-950/30 dark:to-neutral-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center text-center mb-12 md:mb-24 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400 leading-[1.1] pb-2">
            Engineering <span className="text-primary drop-shadow-sm">Precision</span><br/>
            Delivering <span className="text-primary drop-shadow-sm">Excellence</span>
          </h2>
          <p className="max-w-[750px] text-lg sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium mt-6">
            With multiple manufacturing units strategically located across India, Track Components Ltd. specializes in precision-engineered automotive components. Our commitment to innovation, operational efficiency, and quality excellence enables us to meet the evolving demands of the automotive industry.
          </p>
        </div>
        
        <div className="relative max-w-5xl mx-auto mt-8 md:mt-24">
          {/* Center Timeline Line (Desktop Only) */}
          <div className="absolute left-[50%] top-4 bottom-4 w-px bg-gradient-to-b from-primary/10 via-primary/60 to-primary/10 -translate-x-1/2 rounded-full hidden md:block"></div>
          
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto md:block space-x-6 md:space-x-0 md:space-y-24 pb-8 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-4 px-8 md:mx-0 md:px-0"
          >
            {/* TIMELINE ITEM 1: SUV */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group shrink-0 w-[85vw] md:w-full snap-center">
              {/* Timeline Dot */}
              <div className="absolute left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(234,88,12,0.8)] ring-4 ring-neutral-100 dark:ring-neutral-900 hidden md:block transition-all duration-500 group-hover:scale-[1.7] group-hover:bg-red-500"></div>
              
              {/* Left side (Image) */}
              <div className="w-full md:w-[45%] mb-6 md:mb-0 relative">
                <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-neutral-200 dark:shadow-black/50 border border-neutral-200 dark:border-white/10 aspect-[16/9] md:aspect-[4/3] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.2)] transition-all duration-500 bg-white dark:bg-black">
                  <img src="https://www.trackcomponentsltd.com/images/4wproduct/SUV.jpg" alt="SUV Components" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
              
              {/* Right side (Content) */}
              <div className="w-full md:w-[45%] text-left md:pl-8 lg:pl-12 flex flex-col justify-center">
                <div className="inline-block p-6 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-white/50 dark:border-white/5 shadow-sm group-hover:border-primary/20 transition-colors w-full">
                  <h3 className="mb-5 text-2xl md:text-3xl font-black text-neutral-900 dark:text-white flex items-center">
                    <span className="w-8 h-1 bg-primary mr-4 rounded-full hidden md:block"></span> SUV
                  </h3>
                  <ul className="space-y-3 font-semibold text-neutral-700 dark:text-neutral-300">
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> Run Channel</li>
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> Long Member</li>
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> SASH</li>
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> Cross Member</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TIMELINE ITEM 2: MUV (Alternating Layout) */}
            <div className="relative flex flex-col md:flex-row-reverse items-center justify-between group shrink-0 w-[85vw] md:w-full snap-center">
              {/* Timeline Dot */}
              <div className="absolute left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(234,88,12,0.8)] ring-4 ring-neutral-100 dark:ring-neutral-900 hidden md:block transition-all duration-500 group-hover:scale-[1.7] group-hover:bg-red-500"></div>
              
              {/* Right side (Image logically placed here for desktop alternate) */}
              <div className="w-full md:w-[45%] mb-6 md:mb-0 relative">
                <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-neutral-200 dark:shadow-black/50 border border-neutral-200 dark:border-white/10 aspect-[16/9] md:aspect-[4/3] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.2)] transition-all duration-500 bg-white dark:bg-black">
                  <img src="https://www.trackcomponentsltd.com/images/4wproduct/Bolero.avif" alt="MUV Components" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
              
              {/* Left side (Content logically placed here for desktop alternate) */}
              <div className="w-full md:w-[45%] md:pr-8 lg:pr-12 flex flex-col justify-center items-start md:items-end md:text-right">
                <div className="inline-block text-left p-6 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-white/50 dark:border-white/5 shadow-sm group-hover:border-primary/20 transition-colors w-full">
                  <h3 className="mb-5 text-2xl md:text-3xl font-black text-neutral-900 dark:text-white flex items-center md:flex-row-reverse md:justify-end">
                    <span className="hidden md:block w-8 h-1 bg-primary ml-4 rounded-full"></span>
                    MUV
                  </h3>
                  <ul className="space-y-3 font-semibold text-neutral-700 dark:text-neutral-300 inline-block text-left md:text-right w-full md:w-auto">
                    <li className="flex items-center md:flex-row-reverse"><ChevronRight className="h-5 w-5 text-primary mr-3 md:mr-0 md:ml-3 shrink-0 hidden md:block" /><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0 md:hidden" /> Run Channel</li>
                    <li className="flex items-center md:flex-row-reverse"><ChevronRight className="h-5 w-5 text-primary mr-3 md:mr-0 md:ml-3 shrink-0 hidden md:block" /><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0 md:hidden" /> Roof Rail</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TIMELINE ITEM 3: Electric Vehicle */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group shrink-0 w-[85vw] md:w-full snap-center pr-8 md:pr-0">
              {/* Timeline Dot */}
              <div className="absolute left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(234,88,12,0.8)] ring-4 ring-neutral-100 dark:ring-neutral-900 hidden md:block transition-all duration-500 group-hover:scale-[1.7] group-hover:bg-red-500"></div>
              
              {/* Left side (Image) */}
              <div className="w-full md:w-[45%] mb-6 md:mb-0 relative">
                <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-neutral-200 dark:shadow-black/50 border border-neutral-200 dark:border-white/10 aspect-[16/9] md:aspect-[4/3] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.2)] transition-all duration-500 bg-white dark:bg-black">
                  <img src="https://www.trackcomponentsltd.com/images/4wproduct/BE6.jpg" alt="Electric Vehicle Components" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
              
              {/* Right side (Content) */}
              <div className="w-full md:w-[45%] text-left md:pl-8 lg:pl-12 flex flex-col justify-center">
                <div className="inline-block p-6 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-white/50 dark:border-white/5 shadow-sm group-hover:border-primary/20 transition-colors w-full">
                  <h3 className="mb-5 text-2xl md:text-3xl font-black text-neutral-900 dark:text-white flex items-center">
                    <span className="w-8 h-1 bg-primary mr-4 rounded-full hidden md:block"></span> Electric Vehicle
                  </h3>
                  <ul className="space-y-3 font-semibold text-neutral-700 dark:text-neutral-300">
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> Run Channel</li>
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> Battery Box</li>
                    <li className="flex items-center"><ChevronRight className="h-5 w-5 text-primary mr-3 shrink-0" /> CCB</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
