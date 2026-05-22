"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only show after scrolling down 150px
      if (window.scrollY > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-4 pb-4 pt-2 bg-slate-950/80 backdrop-blur-md border-t border-slate-900 shadow-2xl flex gap-3">
      {/* Phone Icon/Link */}
      <a 
        href="tel:5593142471" 
        className="flex-1 flex items-center justify-center space-x-2 bg-slate-900 border border-slate-800 text-white font-black py-3 px-4 rounded-xl shadow-lg active:scale-95 transition-transform"
      >
        <Phone className="w-5 h-5 text-sky-accent animate-bounce" />
        <span className="text-sm">Call Now</span>
      </a>

      {/* Book Icon/Link */}
      <Link 
        href="/contact" 
        className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 text-white font-black py-3 px-4 rounded-xl shadow-lg shadow-teal/20 active:scale-95 transition-transform"
      >
        <Calendar className="w-5 h-5 text-sky-accent" />
        <span className="text-sm">Book Online</span>
      </Link>
    </div>
  );
}
