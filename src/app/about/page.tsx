import React from "react";
import { History, Shield, Factory, Award, CheckCircle2, Milestone } from "lucide-react";

export default function AboutPage() {
  const policies = [
    { title: "Quality Policy", img: "https://www.trackcomponentsltd.com/images/policy/Quality.jpg" },
    { title: "TPM Policy", img: "https://www.trackcomponentsltd.com/images/policy/TPM.jpg" },
    { title: "SHINE Policy", img: "https://www.trackcomponentsltd.com/images/policy/SHINE.jpg" },
    { title: "EOHS Policy", img: "https://www.trackcomponentsltd.com/images/policy/EOHS.jpg" },
  ];

  const infrastructure = [
    { name: "Press Machine (1000T)", img: "https://www.trackcomponentsltd.com/images/machines/Machine2.jpg" },
    { name: "Roll Forming Machine", img: "https://www.trackcomponentsltd.com/images/machines/rfm.png" },
    { name: "Spot Welding", img: "https://www.trackcomponentsltd.com/images/machines/spot.png" },
    { name: "Pipe Bending", img: "https://www.trackcomponentsltd.com/images/machines/pipebending.png" },
    { name: "Projection Welding", img: "https://www.trackcomponentsltd.com/images/machines/ProjectionWelding.png" },
    { name: "Inspection Facility", img: "https://www.trackcomponentsltd.com/images/machines/inspection.png" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO / INTRO */}
      <section className="relative py-12 md:py-24 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary mb-8 animate-fade-in shadow-xl">
            <Shield className="h-4 w-4 mr-2" />
            ISO 9001:2008 & TS-16949:2009 Certified
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] animate-slide-up">
            Track <span className="text-primary italic">Components</span> <br />
            Our Legacy of Precision
          </h1>
          <p className="max-w-3xl mx-auto text-neutral-300 text-lg md:text-xl leading-relaxed font-medium animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Established in December 2002 under the visionary leadership of Mr. Rattan Kapur and Mr. Sandeep Chandhok, Track has grown into a trusted name in the auto-components sector with 7 advanced manufacturing units across India.
          </p>
        </div>
      </section>

      {/* CORE IDENTITY */}
      <section className="py-12 md:py-24 bg-white dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              <h2 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mr-4">
                  <History className="text-primary h-6 w-6" />
                </div>
                Who We Are
              </h2>
              <div className="space-y-6 text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
                <p>
                  Track Components Ltd. is a true manufacturing partner for Press Parts, Sheet Metal Parts, Cross Car Beams, and complex welded assemblies. We are the reliable choice for high-volume automotive parts, serving global 4-wheeler OEMs.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Strategic Indian Locations",
                    "7 Manufacturing Units",
                    "Innovation Driven",
                    "Scale & Efficiency",
                    "Operational Excellence",
                    "Global Standards"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="font-bold text-neutral-800 dark:text-neutral-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl animate-slide-up max-h-[450px]" style={{ animationDelay: '0.2s' }}>
              <img 
                src="https://www.trackcomponentsltd.com/images/about-info-box/1.png" 
                alt="Track Facilities" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                <div className="text-white text-3xl font-black">20+ Years</div>
                <div className="text-primary font-bold">Of Industry Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE GRID */}
      <section className="py-12 md:py-24 bg-neutral-50 dark:bg-neutral-900/40 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white mb-6">
              Our <span className="text-primary">Infrastructure</span>
            </h2>
            <p className="max-w-2xl text-neutral-500 font-medium text-lg">
              State-of-the-art machinery and automated inspection facilities powering our high-volume production lines.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {infrastructure.map((item, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl bg-white dark:bg-black border border-neutral-200 dark:border-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-primary/20">
                <div className="aspect-[4/3] overflow-hidden">
                   <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                   <h4 className="font-bold text-neutral-900 dark:text-white text-lg group-hover:text-primary transition-colors">{item.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR POLICIES */}
      <section className="py-12 md:py-24 bg-white dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white">Our <span className="text-primary italic">Policies</span></h2>
        </div>
        <div className="container mx-auto px-4 max-w-6xl">
           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {policies.map((p, i) => (
               <div key={i} className="flex flex-col items-center space-y-4 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                 <div className="relative w-48 h-64 rounded-3xl overflow-hidden shadow-lg border-2 border-transparent hover:border-primary transition-all">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                 </div>
                 <h3 className="font-bold text-neutral-900 dark:text-neutral-200">{p.title}</h3>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* MILESTONES / AWARDS */}
      <section className="py-12 md:py-24 bg-neutral-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center text-primary font-bold uppercase tracking-widest text-sm mb-6">
                <Milestone className="mr-2 h-5 w-5" />
                Journey to Success
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Milestones & <br /><span className="text-primary italic">Accolades</span></h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-8 font-medium">
                Our commitment to quality has been recognized through numerous awards and appreciations from leading automobile manufacturers and industry bodies.
              </p>
              <div className="flex space-x-4">
                 <div className="w-32 h-1 bg-primary rounded-full"></div>
                 <div className="w-8 h-1 bg-white/20 rounded-full"></div>
                 <div className="w-8 h-1 bg-white/20 rounded-full"></div>
              </div>
            </div>
            <div className="lg:col-span-7">
               <div className="grid grid-cols-2 gap-6 md:gap-10">
                 {[
                   "https://www.trackcomponentsltd.com/images/awards/milestone1.png",
                   "https://www.trackcomponentsltd.com/images/awards/milestone2.png",
                   "https://www.trackcomponentsltd.com/images/awards/award1.png",
                   "https://www.trackcomponentsltd.com/images/policy/TRACK.jpg"
                 ].map((src, i) => (
                   <div key={i} className="aspect-square bg-white/5 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-center border border-white/10 hover:border-primary/50 transition-all hover:scale-105 group">
                      <img src={src} alt="Recognition" className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-12 md:py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Ready to leverage our <br className="hidden md:block" /> full manufacturing ecosystem?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="h-14 px-10 rounded-full bg-white text-primary font-black text-lg flex items-center justify-center shadow-2xl hover:scale-105 transition-all">
              Start Your Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
