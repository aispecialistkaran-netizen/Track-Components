"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, Home, Info, ShoppingBag, MapPin, Settings, Mail } from "lucide-react";
import { BrandLogo } from "./brand-logo";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { href: "/", label: "Home", icon: <Home className="h-5 w-5" /> },
    { href: "/about", label: "About Legacy", icon: <Info className="h-5 w-5" /> },
    { href: "/products", label: "Products Catalog", icon: <ShoppingBag className="h-5 w-5" /> },
    { href: "/plants", label: "Facilities Network", icon: <MapPin className="h-5 w-5" /> },
    { href: "/contact", label: "Engineering Inquiry", icon: <Mail className="h-5 w-5" /> },
  ];

  return (
    <div className="md:hidden">
      {/* TRIGGER BUTTON */}
      <button 
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-xl bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white transition-all transform hover:scale-105 active:scale-95"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* FULL SCREEN OVERLAY */}
      {isOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen z-[9999] bg-white dark:bg-black overflow-hidden flex flex-col animate-slide-right">
             {/* Header */}
             <div className="h-20 px-6 flex items-center justify-between border-b border-neutral-100 dark:border-white/5">
                <BrandLogo />
                <button 
                   onClick={() => setIsOpen(false)}
                   className="p-3 rounded-2xl bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white transition-all active:scale-90"
                >
                   <X className="h-7 w-7" />
                </button>
             </div>

             {/* Links - Refined & Balanced */}
             <nav className="flex-1 overflow-y-auto p-6 py-12 flex flex-col gap-1">
                {navLinks.map((link) => (
                   <Link 
                     key={link.href}
                     href={link.href}
                     onClick={() => setIsOpen(false)}
                     className="flex items-center group w-full p-4 rounded-2xl text-neutral-800 dark:text-neutral-200 font-bold text-xl hover:bg-neutral-100 dark:hover:bg-white/5 transition-all"
                   >
                     <span className="mr-5 text-primary/70 group-hover:text-primary transition-colors">{link.icon}</span>
                     <span className="tracking-tight">{link.label}</span>
                     <ArrowRight className="ml-auto h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                   </Link>
                ))}
             </nav>

             {/* Footer - Refined */}
             <div className="p-8 border-t border-neutral-100 dark:border-white/5 bg-neutral-50 dark:bg-neutral-900/40 mt-auto">
                <div className="flex flex-col gap-5">
                   <div>
                      <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Corporate Support</div>
                      <div className="text-base font-bold text-neutral-900 dark:text-white">info@trackcomponents.in</div>
                   </div>
                   <Link 
                     href="/contact" 
                     onClick={() => setIsOpen(false)}
                     className="h-14 w-full flex items-center justify-center bg-primary text-white font-bold rounded-xl text-base uppercase tracking-wider shadow-xl transition-all active:scale-95"
                   >
                      Get Technical Assistance
                   </Link>
                </div>
             </div>
        </div>
      )}
    </div>
  );
}
