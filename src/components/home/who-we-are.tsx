import { CheckCircle2 } from "lucide-react";

export function WhoWeAre() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-neutral-50 to-white dark:from-[#0a0a0a] dark:via-neutral-900/30 dark:to-[#0a0a0a]">
      {/* Dotted Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] dark:bg-[radial-gradient(#262626_1.5px,transparent_1.5px)] bg-[size:24px_24px]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Content Side */}
          <div className="order-2 md:order-1 animate-slide-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-[1.1] text-neutral-900 dark:text-white">
              Who We <span className="text-primary">Are</span>
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
              Track Components Ltd. is a leading automotive component manufacturer established in December 2002. With multiple state-of-the-art manufacturing facilities across India, we specialize in precision-engineered solutions that meet global automotive standards. Driven by innovation, operational excellence, and a strong leadership vision, we are committed to delivering quality, reliability, and long-term value to our customers.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start"><CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" /><span className="text-neutral-700 dark:text-neutral-300 font-medium">Deliver Environmentally Responsible manufacturing solutions</span></li>
              <li className="flex items-start"><CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" /><span className="text-neutral-700 dark:text-neutral-300 font-medium">Foster a safe and progressive working environment</span></li>
              <li className="flex items-start"><CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" /><span className="text-neutral-700 dark:text-neutral-300 font-medium">Build long-term partnerships with customers and communities</span></li>
              <li className="flex items-start"><CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" /><span className="text-neutral-700 dark:text-neutral-300 font-medium">Uphold the highest ethical and quality standards</span></li>
              <li className="flex items-start"><CheckCircle2 className="h-6 w-6 text-primary mr-3 shrink-0" /><span className="text-neutral-700 dark:text-neutral-300 font-medium">Drive continuous improvement across all operations</span></li>
            </ul>
          </div>

          {/* Image Collage Side */}
          <div className="order-1 md:order-2 relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative h-[300px] sm:h-[420px] w-full">
              {/* Main image */}
              <div className="absolute top-0 right-0 w-[80%] h-[75%] rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-white/10 z-10 group bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://www.trackcomponentsltd.com/images/about-info-box/1.png" alt="Warehouse Facilities" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              {/* Secondary overlapping image */}
              <div className="absolute bottom-0 left-0 w-[60%] h-[60%] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[6px] border-white dark:border-[#0a0a0a] z-20 group bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRay3q8_Xo2s47DgQAdpRKEaUiLitmsLsHad4tJ3XbJVEIJbQpa" alt="Precision Engineering" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              {/* Decorative element */}
              <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-[50px] -z-10"></div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
