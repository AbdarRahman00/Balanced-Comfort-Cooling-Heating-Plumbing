import React from "react";
import Link from "next/link";
import { serviceAreasData } from "@/lib/data/service-areas";
import { 
  MapPin, 
  Phone, 
  Calendar,
  CheckCircle,
  Clock,
  ShieldCheck,
  Star
} from "lucide-react";

export default function ServiceAreasPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <MapPin className="w-4 h-4 text-sky-accent" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Tulare & Fresno County Dispatch</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Our Central Valley <br />
              <span className="text-sky-accent font-black">Service Coverage</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Balanced Comfort provides rapid-response heating, air conditioning, plumbing, and restoration services to residential and commercial properties across Visalia, Fresno, Clovis, Tulare, and surrounding hubs.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-3.5 px-6 rounded-xl transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-sky-accent" />
                <span>Call Dispatch (559) 314-2471</span>
              </a>
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-slate-750 transition-all"
              >
                <span>Schedule Service</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. City Grid Section Wrap */}
      <div className="py-16 bg-slate-50">

      {/* 2. City Grid Section */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceAreasData.map((area) => (
            <div 
              key={area.slug}
              className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-lg hover:border-teal/30 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-teal/10 text-teal flex items-center justify-center">
                      <MapPin className="w-4 h-4 animate-bounce" />
                    </div>
                    <h3 className="font-heading font-black text-navy text-lg tracking-tight">
                      {area.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 py-1 px-2.5 rounded-lg border border-slate-100">
                    {area.county}
                  </span>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  {area.description}
                </p>

                {/* Highlight parameters */}
                <div className="space-y-2 pt-4 border-t border-slate-100 text-xs">
                  <h4 className="font-bold text-navy uppercase tracking-wide text-[10px]">Service Features</h4>
                  {area.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-teal" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ZIP and Phone */}
              <div className="pt-6 mt-6 border-t border-slate-100 text-[10px] text-slate-500 font-bold flex items-center justify-between">
                <span>ZIP Codes: {area.zipCodes.slice(0, 3).join(", ")}</span>
                <span className="text-teal font-extrabold">(559) 314-2471</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>

    </div>
  );
}
