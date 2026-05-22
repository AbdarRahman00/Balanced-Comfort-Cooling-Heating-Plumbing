"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/lib/data/services";
import { 
  Search, 
  Snowflake, 
  Droplet, 
  Shield, 
  ArrowRight, 
  Phone, 
  Calendar,
  Wrench,
  Flame,
  Zap,
  TrendingUp,
  Clock,
  ShieldCheck,
  CheckCircle
} from "lucide-react";

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "hvac" | "plumbing" | "specialized">("all");

  const filteredServices = Object.values(servicesData).filter((service) => {
    const matchesTab = activeTab === "all" || service.category === activeTab;
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-accent animate-pulse" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Catalog Directory</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Our 26 Master <br />
              <span className="text-sky-accent font-black">Comfort Programs</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              From emergency plumbing line fixes to central heating and air conditioning replacements, we provide a complete lineup of premium local solutions across Visalia and the Central Valley.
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
                <span>Book Online Booking</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Catalog Grid Wrap */}
      <div className="py-16 bg-slate-50">

      {/* 2. Main Catalog Grid */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 space-y-8">
        
        {/* Search and Filters */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {[
              { id: "all", label: "All Programs" },
              { id: "hvac", label: "Heating & Cooling" },
              { id: "plumbing", label: "Plumbing Experts" },
              { id: "specialized", label: "Restoration & Specialty" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-4 rounded-xl text-xs font-black transition-all ${
                  activeTab === tab.id 
                    ? "bg-slate-900 text-white" 
                    : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80 shrink-0">
            <input 
              type="text" 
              placeholder="Search by keyword..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-slate-800 text-sm focus:outline-none focus:border-teal placeholder-slate-400"
            />
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-3.5" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => {
              const isHVAC = service.category === "hvac";
              const isPlumbing = service.category === "plumbing";
              
              return (
                <div 
                  key={service.slug}
                  className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-teal/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Category Label */}
                    <span className="text-[10px] font-black text-teal uppercase tracking-widest block">
                      {isHVAC ? "HVAC comfort" : isPlumbing ? "Plumbing Specialist" : "Restoration specialty"}
                    </span>

                    {/* Headline */}
                    <h3 className="font-heading font-black text-navy text-xl tracking-tight leading-tight">
                      {service.title}
                    </h3>

                    {/* Paragraph */}
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>

                    {/* Mini details list */}
                    <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-teal" />
                        <span>Upfront Flat-Rate pricing</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ShieldCheck className="w-4 h-4 text-sky-accent" />
                        <span>Code-Compliant warranty</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA link */}
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <Link 
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center space-x-1.5 text-teal hover:text-teal-700 font-bold text-xs group"
                    >
                      <span>Explore service details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12 text-slate-500 text-sm">
              No matching programs found. Please clear or modify your search terms.
            </div>
          )}
        </div>

        {/* Emergency Callout Card */}
        <div className="bg-slate-900 border border-slate-800 text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-red-500/10 rounded-2xl text-red-500 shrink-0">
              <Clock className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <h4 className="font-heading font-black text-lg text-white">Looking for Immediate Technical Dispatch?</h4>
              <p className="text-xs text-slate-400 mt-1">We maintain standby plumbing & HVAC crews 24 hours a day for absolute residential emergencies.</p>
            </div>
          </div>
          <a 
            href="tel:5593142471" 
            className="bg-red-650 hover:bg-red-700 text-white font-black py-3.5 px-6 rounded-xl shadow-lg transition-colors text-xs uppercase tracking-wider shrink-0 w-full md:w-auto text-center"
          >
            Emergency hotline
          </a>
        </div>

      </section>
      </div>

    </div>
  );
}
