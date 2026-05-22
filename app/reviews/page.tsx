"use client";

import React, { useState } from "react";
import Link from "next/link";
import { reviewsData, reviewStats } from "@/lib/data/reviews";
import { 
  Star, 
  MapPin, 
  Phone, 
  Calendar,
  CheckCircle,
  ThumbsUp,
  MessageSquare,
  Award
} from "lucide-react";

export default function ReviewsPage() {
  const [filter, setFilter] = useState<"all" | "ac" | "drain" | "water heater" | "furnace">("all");

  const filteredReviews = reviewsData.filter(rev => {
    if (filter === "all") return true;
    return rev.service.toLowerCase().includes(filter);
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <Star className="w-4 h-4 text-gold-accent fill-current" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Verified social proof</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Trusted By The <br />
              <span className="text-sky-accent font-black">Visalia Community</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Balanced Comfort takes immense pride in delivering 5-star cooling, heating, plumbing, and restoration services. Explore real, verified customer ratings from homeowners across the Central Valley.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-3.5 px-6 rounded-xl transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-sky-accent" />
                <span>Call Now (559) 314-2471</span>
              </a>
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-slate-750 transition-all"
              >
                <span>Book Online Service</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Rating Metrics Dashboard Wrap */}
      <div className="py-16 bg-slate-50">

      {/* 2. Rating Metrics Dashboard */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm text-center">
          <div className="space-y-2 border-r last:border-r-0 border-slate-100 flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block">Average Rating</span>
            <div className="flex items-center space-x-2">
              <span className="text-4xl font-heading font-black text-navy">{reviewStats.averageRating}</span>
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-accent fill-current" />
                ))}
              </div>
            </div>
            <span className="text-[10px] text-slate-400">Based on verified Google Maps indices</span>
          </div>

          <div className="space-y-2 border-r last:border-r-0 border-slate-100 flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block">Total Reviews</span>
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-6 h-6 text-teal" />
              <span className="text-4xl font-heading font-black text-navy">{reviewStats.totalReviews}+ Verified</span>
            </div>
            <span className="text-[10px] text-slate-400">Aggregated Tulare & Fresno records</span>
          </div>

          <div className="space-y-2 border-r last:border-r-0 border-slate-100 flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block">Recommendation Rate</span>
            <div className="flex items-center space-x-2">
              <ThumbsUp className="w-6 h-6 text-sky-accent" />
              <span className="text-4xl font-heading font-black text-navy">{reviewStats.recommendationRate}%</span>
            </div>
            <span className="text-[10px] text-slate-400">Guaranteed customer satisfaction rates</span>
          </div>
        </div>
      </section>
      </div>

      {/* 3. Filter and Reviews Grid */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 space-y-8">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-200">
          {[
            { id: "all", label: "All Reviews" },
            { id: "ac", label: "Cooling & AC" },
            { id: "furnace", label: "Furnaces & Heating" },
            { id: "drain", label: "Drain Services" },
            { id: "water heater", label: "Water Heaters" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`py-2 px-4 rounded-xl text-xs font-black transition-all ${
                filter === tab.id 
                  ? "bg-slate-900 text-white" 
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredReviews.map((review) => (
            <div 
              key={review.id}
              className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-navy text-sm">
                      {review.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 flex items-center mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-teal mr-1" />
                      <span>{review.location}</span>
                    </p>
                  </div>
                  <div className="flex space-x-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold-accent fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-slate-600 text-xs italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              {/* Service type and date */}
              <div className="pt-6 mt-6 border-t border-slate-100 text-[10px] text-slate-500 font-bold flex items-center justify-between">
                <span className="text-teal bg-teal/10 px-2.5 py-1 rounded-lg">
                  Verified {review.service}
                </span>
                <span>{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
}
