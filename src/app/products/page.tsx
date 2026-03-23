import React from "react";
import { Package, Car, Award, Cog, Layers } from "lucide-react";

export default function ProductsPage() {
  const categories = [
    { name: "Z101", img: "https://www.trackcomponentsltd.com/images/4wproduct/popup/Z101.jpg" },
    { name: "W601", img: "https://www.trackcomponentsltd.com/images/4wproduct/popup/W601.jpg" },
    { name: "Thar Components", img: "https://www.trackcomponentsltd.com/images/4wproduct/popup/Thar.png" },
  ];

  const products = [
    { title: "REINF HD LMP PNL RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/1.jpg" },
    { title: "PANEL RR WHEEL HOUSE OTR RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/2.jpg" },
    { title: "PNL WHL HOUSE RR INR RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/3.jpg" },
    { title: "PNL EXTN RR BODY SIDE OUTER RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/4.jpg" },
    { title: "REINF SPARE TYRE SUPPORT", img: "https://www.trackcomponentsltd.com/images/4wproduct/5.jpg" },
    { title: "REINF PILLAR C INNER UPPER RH / LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/6.jpg" },
    { title: "PNL EXTN PLR C INR LWR RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/7.jpg" },
    { title: "PANEL PLR D OUTER LWR RH / LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/8.jpg" },
    { title: "PANEL WINDSHIELD LOWER", img: "https://www.trackcomponentsltd.com/images/4wproduct/9.jpg" },
    { title: "MEMBER VERTICAL FRT RH", img: "https://www.trackcomponentsltd.com/images/4wproduct/10.jpg" },
    { title: "REINFORCEMENT QTR RH/ LH", img: "https://www.trackcomponentsltd.com/images/4wproduct/11.jpg" },
    { title: "CROSS CAR BEAM S101", img: "https://www.trackcomponentsltd.com/images/4wproduct/12.jpg" },
    { title: "CROSS CAR BEAM P405", img: "https://www.trackcomponentsltd.com/images/4wproduct/13.jpg" },
    { title: "CROSS CAR BEAM TUV 300", img: "https://www.trackcomponentsltd.com/images/4wproduct/14.jpg" },
    { title: "DOOR SASH FRONT & REAR", img: "https://www.trackcomponentsltd.com/images/4wproduct/15.jpg" },
    { title: "SLIDING DOOR MECHANISM", img: "https://www.trackcomponentsltd.com/images/4wproduct/16.jpg" },
    { title: "BIW ASSEMBLY", img: "https://www.trackcomponentsltd.com/images/4wproduct/17.jpg" },
    { title: "SLIDING DOOR ACE VENTURE", img: "https://www.trackcomponentsltd.com/images/4wproduct/18.jpg" },
    { title: "BIW ASSEMBLY", img: "https://www.trackcomponentsltd.com/images/4wproduct/19.jpg" },
    { title: "CROSS CAR BEAM ASSEMBLY", img: "https://www.trackcomponentsltd.com/images/4wproduct/20.jpg" },
    { title: "DOOR MECHANISM SHEET METAL", img: "https://www.trackcomponentsltd.com/images/4wproduct/21.jpg" },
    { title: "MPV SLIDING DOOR RAILS", img: "https://www.trackcomponentsltd.com/images/4wproduct/23.jpg" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative py-12 md:py-24 bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm font-bold text-primary mb-6 animate-fade-in shadow-2xl">
            <Package className="h-4 w-4 mr-2" />
            Precision Engineering Catalog
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
            Component <span className="text-primary italic">Excellence</span>
          </h1>
          <p className="max-w-2xl mx-auto text-neutral-400 text-lg font-medium leading-relaxed">
            Leading the automotive industry with state-of-the-art sheet metal parts, complex welded assemblies, and innovative structural solutions.
          </p>
        </div>
      </section>

      {/* TOP TIER PROJECTS */}
      <section className="py-12 md:py-24 bg-white dark:bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-12">
            <div className="h-10 w-2 bg-primary rounded-full"></div>
            <h2 className="text-3xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">Focus Platforms</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <div key={i} className="group relative rounded-[2rem] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                   <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-neutral-900 dark:text-white mb-2">{cat.name}</h3>
                  <p className="text-neutral-500 font-medium">Advanced structural assembly platform.</p>
                </div>
                <div className="absolute top-6 right-6 h-12 w-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Car className="text-primary h-6 w-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="py-12 md:py-24 bg-neutral-50 dark:bg-neutral-900/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-neutral-900 dark:text-white">Product <span className="text-primary">Range</span></h2>
              <p className="text-neutral-500 font-medium text-lg">Detailed catalog of precision parts and assemblies.</p>
            </div>
            <div className="flex items-center space-x-2 text-primary font-bold bg-primary/10 px-6 py-3 rounded-2xl">
              <Layers className="h-5 w-5" />
              <span>Full BIW Inventory</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((prod, i) => (
              <div key={i} className="group bg-white dark:bg-black rounded-3xl p-4 border border-neutral-200 dark:border-white/5 transition-all duration-300 hover:border-primary/30 hover:shadow-xl">
                 <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 mb-6">
                    <img 
                      src={prod.img} 
                      alt={prod.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                 </div>
                 <h4 className="font-bold text-neutral-900 dark:text-white text-sm leading-tight px-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
                   {prod.title}
                 </h4>
                 <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between px-2">
                    <span className="text-xs font-black text-neutral-400 uppercase tracking-tighter">SKU: TC-{1000 + i}</span>
                    <button className="h-8 w-8 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center hover:bg-primary transition-colors group/btn">
                       <Cog className="h-4 w-4 text-neutral-500 group-hover/btn:text-white" />
                    </button>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-12 md:py-24 bg-primary text-white text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[100px]"></div>
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="inline-flex items-center text-white/80 font-bold uppercase tracking-[0.2em] text-xs mb-8">
             Manufacturing Partner Since 2002
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">Request Component <br /> <span className="text-white italic">Technical Drawings</span></h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="/contact" className="h-16 px-12 rounded-full bg-white text-primary font-black text-xl flex items-center justify-center shadow-2xl hover:scale-105 transition-all w-full sm:w-auto">
              Bulk Inquiry Portal
            </a>
            <div className="flex items-center text-white font-bold space-x-2">
              <Award className="h-6 w-6" />
              <span>TS-16949 Certified Shop</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
