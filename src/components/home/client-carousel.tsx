"use client";

import React from "react";

const clientLogos = [
  "https://www.trackcomponentsltd.com/images/clients/honda.jpg",
  "https://www.trackcomponentsltd.com/images/clients/markexhaust.jpg",
  "https://www.trackcomponentsltd.com/images/clients/mahindra.jpg",
  "https://www.trackcomponentsltd.com/images/clients/tatamotors.jpg",
  "https://www.trackcomponentsltd.com/images/clients/sankei.jpg",
  "https://www.trackcomponentsltd.com/images/clients/Yutaka.jpg",
];

export function ClientCarousel() {
  // Duplicate logos for seamless infinite effect
  const allLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section className="py-16 bg-white dark:bg-[#0a0a0a] border-y border-neutral-100 dark:border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Trusted by Industry Leaders
        </h3>
      </div>
      
      <div className="relative flex whitespace-nowrap overflow-hidden">
        {/* Gradients on sides for fading effect */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-marquee gap-10 md:gap-20 items-center">
          {allLogos.map((logo, index) => (
            <div 
              key={index} 
              className="px-4 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 flex-shrink-0"
            >
              <img 
                src={logo} 
                alt="Client Logo" 
                className="h-12 md:h-16 w-auto object-contain dark:brightness-110" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
