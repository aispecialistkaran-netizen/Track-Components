import { TypingHeading } from "@/components/typing-heading";
import { HeroForm } from "@/components/hero-form";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden py-12 md:py-24 lg:py-0">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://www.trackcomponentsltd.com/images/plants/index.png')" }}
      />
      {/* Subtle overlay to let the image shine while ensuring text legibility */}
      <div className="absolute inset-0 bg-black/50 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"></div>

      <div className="relative z-10 container px-4 md:px-6 mx-auto pt-0 md:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN - Text Content */}
          <div className="flex flex-col items-start text-left animate-slide-up">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md px-3 py-1 text-sm font-medium text-white mb-6 shadow-lg">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
              Industry 4.0 Standard
            </div>
            
            <h1 className="select-none text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6 drop-shadow-lg min-h-[140px] md:min-h-[180px] leading-[1.1]">
              <span className="font-semibold drop-shadow-md">Delivering</span> <br />
              <TypingHeading /> <br />
              <span className="font-medium text-neutral-200">At Scale.</span>
            </h1>
            
            <p className="max-w-[600px] text-lg text-neutral-200 mb-10 drop-shadow-md">
              Leading the automotive tier-1 ecosystem with precision BIW assemblies, structural components and complex sheet metal solutions since 2002.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <a href="/contact" className="group relative overflow-hidden inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md bg-primary px-8 text-sm font-semibold text-white shadow-lg transition-all duration-500 hover:shadow-red-600/40 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <span className="absolute left-0 top-0 bottom-0 w-0 bg-red-600 transition-all duration-500 ease-out group-hover:w-full"></span>
                <span className="relative z-10">Request Engineering Quote</span>
              </a>
              <a href="/#capabilities" className="group relative overflow-hidden inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md border border-white/30 bg-black/40 backdrop-blur-md px-8 text-sm font-medium text-white shadow-sm transition-all duration-500 hover:border-white/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <span className="absolute left-0 top-0 bottom-0 w-0 bg-white/20 transition-all duration-500 ease-out group-hover:w-full"></span>
                <span className="relative z-10">View Capabilities</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN - Lead Generation Form */}
          <div className="w-full max-w-md mx-auto lg:ml-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white/5 dark:bg-black/20 backdrop-blur-2xl p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] border border-white/20 relative overflow-hidden">
              {/* Decorative glowing orbs behind form */}
              <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-white/5 rounded-full blur-[60px] pointer-events-none"></div>

              <div className="mb-8 text-center relative z-10">
                <h3 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Get an Estimate</h3>
                <p className="text-sm text-neutral-200 mt-2 font-medium drop-shadow-sm">Fill out your details to receive prompt engineering assistance.</p>
              </div>

              <div className="relative z-10">
                <HeroForm />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
