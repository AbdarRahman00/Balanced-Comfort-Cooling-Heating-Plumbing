import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Users, 
  Award, 
  CheckCircle, 
  Phone, 
  Calendar,
  Heart,
  MapPin,
  Clock
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-accent" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Vetted local contractors</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Honest Comfort <br />
              <span className="text-sky-accent font-black">Tailored For Families</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Balanced Comfort Cooling, Heating & Plumbing is Visalia's premier home service provider. We are driven by a commitment to deliver clean workmanship, upfront rates, and high-efficiency home comfort engineering.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-3.5 px-6 rounded-xl transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-sky-accent" />
                <span>(559) 314-2471</span>
              </a>
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-slate-750 transition-all"
              >
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Narrative Section Wrap */}
      <div className="py-16 bg-slate-50">

      {/* 2. Main Narrative Story */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">Our Legacy</span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight leading-none">
              A Company Built On Transparency & Reliability
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Founded on the simple principle that home services should be transparent, Balanced Comfort has grown to become the Central Valley's most trusted name in HVAC, plumbing, and restoration. 
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Under CEO Tou Yang's leadership, we have rejected the typical sales-heavy model used by generic contractors. Instead, we invest heavily in technical certifications (NATE), safety background checks, and state-of-the-art tools. When our technician enters your home, you are receiving an expert whose only goal is to diagnose and restore your heating, cooling, or plumbing safely.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Whether we are clearing a root-invaded sewer line in Visalia, installing a high-efficiency heat pump in Clovis, or drying out structural water damage in Fresno, we represent a standard of premium engineering you can verify instantly in our 5-star customer reviews.
            </p>
          </div>

          {/* Right Core Values Box */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-black text-lg text-navy">Our Core Values</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="font-bold text-navy text-sm">Honesty & Upfront Rates</h4>
                <p className="text-xs text-slate-500 mt-1">We present flat diagnostic and repair prices before any work is started. No hourly guesses.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="font-bold text-navy text-sm">Elite Craftsmanship</h4>
                <p className="text-xs text-slate-500 mt-1">All technicians are background-checked, fully certified, and use superior code-compliant parts.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="font-bold text-navy text-sm">Clean Workmanship</h4>
                <p className="text-xs text-slate-500 mt-1">We protect your home using floor coverings, shoe protectors, and sanitize our workspace entirely.</p>
              </div>
            </div>
          </div>

        </div>
      </section>
      </div>

    </div>
  );
}
