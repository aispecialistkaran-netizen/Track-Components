import React from "react";
import { Factory, MapPin, Calendar, Construction, CheckCircle2 } from "lucide-react";

export default function PlantsPage() {
  const plants = [
    {
      id: 1,
      name: "Plant 1",
      location: "Manesar",
      established: "2002",
      production: "2003",
      description: "Track Components Ltd., Manesar – Plant 1 was established in 2002 and started commercial production in 2003.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant1.png",
      status: "Operational"
    },
    {
      id: 2,
      name: "Plant 2",
      location: "Chakan, Pune",
      established: "2010",
      production: "2011",
      description: "Track Components Ltd., Chakan, Pune was established in 2010 and started commercial production in 2011.",
      image: "https://www.trackcomponentsltd.com/images/plants/PLANT2.png",
      status: "Operational"
    },
    {
      id: 3,
      name: "Plant 3",
      location: "Satpur, Nashik",
      established: "2014",
      production: "2014",
      description: "Track Components Ltd., Satpur, Nashik – Plant 3 was established in 2014 and started its commercial production in same year.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant3.png",
      status: "Operational"
    },
    {
      id: 4,
      name: "Plant 4",
      location: "Chakan, Pune",
      established: "2021",
      description: "Track Components Limited, Chakan, Pune – Plant 4 was established in 2021.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant4.png",
      status: "Operational"
    },
    {
      id: 5,
      name: "Plant 5",
      location: "Chakan, Pune",
      established: "2023",
      description: "Plant 5 was established in 2023 and started commercial production the same year.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant5.png",
      status: "Operational"
    },
    {
      id: 6,
      name: "Plant 6",
      location: "Chakan, Pune",
      established: "2024",
      description: "Plant 6 was established in 2024 with planned production the same year.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant6.png",
      status: "Production Ready"
    },
    {
      id: 7,
      name: "Plant 7",
      location: "Chakan, Pune",
      description: "Plant 7 is currently under construction, poised to further expand our manufacturing reach.",
      image: "https://www.trackcomponentsltd.com/images/plants/Plant7.png",
      status: "Under Construction"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative py-12 md:py-24 bg-neutral-900 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-5 py-2 text-sm font-bold text-primary mb-8 shadow-2xl">
            <MapPin className="h-4 w-4 mr-2" />
            Pan-India Manufacturing Network
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase">
            Our <span className="text-primary italic">Facilities</span>
          </h1>
          <p className="max-w-2xl mx-auto text-neutral-400 text-lg md:text-xl font-medium leading-relaxed">
            With 7 strategically located manufacturing units, Track Components ensures proximity to major automotive hubs and rapid delivery for global OEMs.
          </p>
        </div>
      </section>

      {/* PLANTS GRID */}
      <section className="py-12 md:py-24 bg-white dark:bg-[#0a0a0a] relative">
         {/* Subtle map pattern */}
         <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-no-repeat bg-contain"></div>
         
         <div className="container relative z-10 mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
               {plants.map((plant, index) => (
                 <div 
                   key={plant.id} 
                   className="group flex flex-col md:flex-row bg-white dark:bg-black rounded-[2.5rem] overflow-hidden border border-neutral-200 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                 >
                   {/* Image Side */}
                   <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                      <img 
                        src={plant.image} 
                        alt={plant.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-6 left-6">
                         <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-md border ${
                           plant.status === 'Under Construction' 
                           ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' 
                           : 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30'
                         }`}>
                           {plant.status}
                         </span>
                      </div>
                   </div>

                   {/* Content Side */}
                   <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                           <h3 className="text-2xl font-black text-neutral-900 dark:text-white uppercase">{plant.name}</h3>
                           <Factory className="h-6 w-6 text-primary/40" />
                        </div>
                        <div className="flex items-center text-primary font-bold text-sm mb-6">
                           <MapPin className="h-4 w-4 mr-2" />
                           {plant.location}
                        </div>
                        <p className="text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed mb-8">
                           {plant.description}
                        </p>
                      </div>

                      <div className="pt-6 border-t border-neutral-100 dark:border-white/5 grid grid-cols-2 gap-4">
                         <div className="flex items-center text-sm">
                            <Calendar className="h-4 w-4 text-neutral-400 mr-2" />
                            <span className="text-neutral-400 mr-2">Est:</span>
                            <span className="font-bold text-neutral-900 dark:text-white uppercase">{plant.established}</span>
                         </div>
                         {plant.production && (
                           <div className="flex items-center text-sm">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2" />
                              <span className="text-neutral-400 mr-2">Start:</span>
                              <span className="font-bold text-neutral-900 dark:text-white uppercase">{plant.production}</span>
                           </div>
                         )}
                         {plant.status === 'Under Construction' && (
                           <div className="flex items-center text-sm">
                              <Construction className="h-4 w-4 text-amber-500 mr-2" />
                              <span className="font-bold text-amber-500 uppercase">Expanding</span>
                           </div>
                         )}
                      </div>
                   </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CAPACITY STATS STRIP */}
      <section className="py-20 bg-primary/5 dark:bg-primary/10 border-y border-primary/20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
             <div className="text-center md:text-left">
                <div className="text-primary font-black text-5xl mb-2">1M+</div>
                <div className="text-neutral-500 font-bold uppercase tracking-widest text-sm">Square Feet Shop Floor</div>
             </div>
             <div className="w-px h-12 bg-primary/20 hidden md:block"></div>
             <div className="text-center">
                <div className="text-primary font-black text-5xl mb-2">500+</div>
                <div className="text-neutral-500 font-bold uppercase tracking-widest text-sm">Precision Machines</div>
             </div>
             <div className="w-px h-12 bg-primary/20 hidden md:block"></div>
             <div className="text-center md:text-right">
                <div className="text-primary font-black text-5xl mb-2">3 Countries</div>
                <div className="text-neutral-500 font-bold uppercase tracking-widest text-sm">Global Distribution</div>
             </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-24 bg-white dark:bg-[#0a0a0a] text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white mb-8">Want to visit our facilities?</h2>
          <p className="max-w-xl mx-auto text-neutral-500 font-medium mb-12">
            We welcome our OEM partners for plant tours and quality audits at any of our 7 locations.
          </p>
          <a href="/contact" className="inline-flex h-16 px-12 rounded-full bg-primary text-white font-black text-xl items-center justify-center shadow-xl hover:scale-105 transition-all">
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
}
