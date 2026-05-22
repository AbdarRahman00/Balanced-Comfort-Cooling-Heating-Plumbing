"use client";

import React, { useState } from "react";
import Link from "next/link";
import { blogData, BlogPost } from "@/lib/data/blog";
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight,
  BookOpen,
  Filter
} from "lucide-react";

export default function BlogDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPosts = blogData.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      activeCategory === "All" || 
      post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "HVAC", "Plumbing", "Home Care"];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero/Header */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518375246756-347535b81225?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <BookOpen className="w-4 h-4 text-sky-accent" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Expert Advice & Guides</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              The Balanced <br />
              <span className="text-sky-accent font-black">Comfort Journal</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Stay ahead with seasonal home care tips, efficiency guides, and professional advice written by Visalia's top heating, cooling, and plumbing engineers.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Search and Category Filters Wrap */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 space-y-12">

        {/* 2. Search and Category Filters */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Category Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black uppercase text-navy mr-2 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-teal" />
                Filter:
              </span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    activeCategory === category
                      ? "bg-teal text-white shadow-sm"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-navy"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
              />
            </div>

          </div>
        </section>

        {/* 3. Blog Post Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <article 
                key={post.slug}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-lg transition-all flex flex-col group h-full glow-card"
              >
                {/* Visual Thumbnail Block */}
                <div className="p-6 pb-0">
                  <div className="bg-gradient-premium h-48 w-full rounded-2xl flex items-center justify-center p-6 relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-teal/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-white font-heading font-black text-xl leading-tight select-none">
                      {post.title}
                    </span>
                    <div className="absolute top-4 left-4">
                      <span className="bg-teal text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-4 text-slate-400 text-xs">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <h2 className="font-heading font-black text-lg text-navy line-clamp-2 group-hover:text-teal transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Footer Block */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-navy">{post.author}</span>
                    </div>
                    
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-teal font-black text-xs inline-flex items-center space-x-1 hover:translate-x-1 transition-transform"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full py-16 text-center space-y-4 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <p className="text-slate-500 font-bold">No articles found matching your query.</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="bg-teal text-white px-5 py-2.5 rounded-xl text-xs font-black hover:bg-teal-700 transition-all"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </section>

        </div>
      </div>
    </div>
  );
}
