"use client";

import React from "react";
import Link from "next/link";

export function BrandLogo() {
  return (
    <div className="flex items-center select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src="https://www.trackcomponentsltd.com/images/logo2.png" 
        alt="Track Components Logo" 
        className="h-10 md:h-12 w-auto object-contain shrink-0 transition-transform duration-500 hover:scale-110 active:scale-95 contrast-[1.1] brightness-[105%]"
      />
    </div>
  );
}
