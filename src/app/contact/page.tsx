"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER SECTION */}
      <section className="relative py-12 md:py-24 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-neutral-950 to-neutral-950"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            Get in <span className="text-primary italic">Touch</span>
          </h1>
          <p className="max-w-2xl mx-auto text-neutral-400 text-lg md:text-xl font-medium">
            Have questions about our manufacturing capabilities? Partner with Track Components for precision-engineered solutions.
          </p>
        </div>
      </section>

      {/* CONTENT GRID */}
      <section className="py-12 md:py-24 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#262626_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"></div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* LEFT: Contact Information */}
            <div className="lg:col-span-5 space-y-12 animate-slide-up">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6">Corporate Office</h2>
                <div className="space-y-6 text-neutral-700 dark:text-neutral-300">
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-3 rounded-2xl mr-4 shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-neutral-900 dark:text-white uppercase text-xs tracking-widest mb-1">Our Location</h4>
                      <p className="font-medium text-lg leading-snug">Track Components Limited <br />Plant 2: A1/4, Phase IV, M&M Vendor Park, Chakan MIDC, Chakan, Pune, Maharashtra 410501</p>
                    </div>
                  </div>



                  <div className="flex items-start">
                    <div className="bg-primary/10 p-3 rounded-2xl mr-4 shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-neutral-900 dark:text-white uppercase text-xs tracking-widest mb-1">Email Us</h4>
                      <p className="font-medium text-lg">info@trackcomponents.in</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-100 dark:bg-neutral-900/50 p-8 rounded-3xl border border-neutral-200 dark:border-white/5">
                <div className="flex items-center mb-6">
                  <Clock className="h-6 w-6 text-primary mr-3" />
                  <h3 className="font-bold text-xl text-neutral-900 dark:text-white">Operational Hours</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-neutral-200 dark:border-white/5 pb-2">
                    <span className="text-neutral-500 font-medium">Monday - Friday</span>
                    <span className="text-neutral-900 dark:text-white font-bold">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 dark:border-white/5 pb-2">
                    <span className="text-neutral-500 font-medium">Saturday</span>
                    <span className="text-neutral-900 dark:text-white font-bold">10:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Sunday</span>
                    <span className="text-primary font-bold">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Contact Form */}
            <div className="lg:col-span-7 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white dark:bg-black/40 backdrop-blur-xl p-10 rounded-[2.5rem] shadow-2xl border border-neutral-200 dark:border-white/10 relative">
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex items-center space-x-3 mb-10">
                  <div className="h-10 w-2 bg-primary rounded-full"></div>
                  <h3 className="text-3xl font-black text-neutral-900 dark:text-white tracking-tight">Direct Message</h3>
                </div>

                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-500 ml-1 uppercase tracking-wider">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-neutral-100 dark:bg-neutral-900 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-black rounded-2xl h-14 px-6 text-neutral-900 dark:text-white transition-all outline-none font-medium" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-500 ml-1 uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@company.com" 
                        className="w-full bg-neutral-100 dark:bg-neutral-900 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-black rounded-2xl h-14 px-6 text-neutral-900 dark:text-white transition-all outline-none font-medium" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-neutral-500 ml-1 uppercase tracking-wider">Organization / Company</label>
                    <input 
                      type="text" 
                      placeholder="Manufacturing Ltd." 
                      className="w-full bg-neutral-100 dark:bg-neutral-900 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-black rounded-2xl h-14 px-6 text-neutral-900 dark:text-white transition-all outline-none font-medium" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-neutral-500 ml-1 uppercase tracking-wider">How can we help?</label>
                    <textarea 
                      rows={5} 
                      placeholder="Tell us about your requirements..." 
                      className="w-full bg-neutral-100 dark:bg-neutral-900 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-black rounded-3xl p-6 text-neutral-900 dark:text-white transition-all outline-none font-medium resize-none" 
                    />
                  </div>

                  <button className="group relative w-full h-16 bg-primary overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-8">
                    <span className="absolute inset-0 bg-red-600 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500"></span>
                    <span className="relative z-10 flex items-center justify-center text-white font-black text-lg md:text-xl tracking-tight">
                      Send Engineering Inquiry
                      <Send className="ml-3 h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA STRIP */}
      <section className="py-20 border-t border-neutral-200 dark:border-white/5 bg-neutral-50 dark:bg-neutral-900 text-center">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <h4 className="text-2xl font-bold text-neutral-900 dark:text-white">Need immediate assistance?</h4>
            <div className="flex flex-wrap justify-center gap-4">

               <Link href="mailto:info@trackcomponents.in" className="inline-flex items-center h-12 px-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-bold shadow-sm hover:shadow-md transition-all">
                 Email Engineering Team
               </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
