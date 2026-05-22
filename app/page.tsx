"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/lib/data/services";
import { reviewsData, reviewStats } from "@/lib/data/reviews";
import { serviceAreasData } from "@/lib/data/service-areas";
import { 
  Phone, 
  Calendar, 
  Star, 
  ShieldCheck, 
  Clock, 
  Heart, 
  DollarSign, 
  Snowflake, 
  Flame, 
  Droplet, 
  CheckCircle, 
  ArrowRight, 
  Users, 
  MapPin, 
  Zap, 
  Activity, 
  Shield, 
  Award,
  Send,
  ThumbsUp
} from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"all" | "hvac" | "plumbing" | "specialized">("all");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Contact Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("AC Repair");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
  };

  // Filter services based on tab and search term
  const filteredServices = Object.values(servicesData).filter((service) => {
    const matchesTab = activeTab === "all" || service.category === activeTab;
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Stagger Container animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <div className="overflow-hidden">
      
      {/* 1. Premium Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Premium Background Image & Overlay Grid */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=80')" }}
        />
        {/* Decorative Grid Overlay for premium feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.15),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading Copy */}
            <div className="lg:col-span-7 space-y-6 lg:pr-6">
              {/* Emergency / Service Status Indicator */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-sky-accent animate-pulse" />
                <span className="text-xs font-black text-sky-accent uppercase tracking-wider">
                  24/7 Same-Day Emergency Service Dispatch
                </span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white"
              >
                Premium Heating, <br />
                <span className="text-sky-accent">Cooling & Plumbing</span> <br />
                Services in Visalia
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-300 max-w-2xl leading-relaxed"
              >
                Fast response. Honest flat-rate pricing. 5-star comfort solutions tailored for homeowners throughout Visalia & the surrounding Central Valley.
              </motion.p>

              {/* CTAs */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              >
                <Link 
                  href="#contact-form-section" 
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal hover:scale-[1.02] text-white font-black py-4 px-8 rounded-xl shadow-xl shadow-teal/25 transition-all text-base"
                >
                  <Calendar className="w-5 h-5 text-sky-accent" />
                  <span>Book Service Online</span>
                </Link>
                <a 
                  href="tel:5593142471" 
                  className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-8 rounded-xl border border-slate-750 transition-all text-base"
                >
                  <Phone className="w-5 h-5 text-sky-accent" />
                  <span>Call (559) 314-2471</span>
                </a>
              </motion.div>

              {/* Floating Reviews Indicator */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-4 pt-6 border-t border-slate-800/80"
              >
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-sky-accent">V</div>
                  <div className="w-9 h-9 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-teal">F</div>
                  <div className="w-9 h-9 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-gold-accent">C</div>
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold-accent fill-current" />
                    ))}
                    <span className="text-sm font-bold text-white pl-1">{reviewStats.averageRating} Stars</span>
                  </div>
                  <p className="text-xs text-slate-400">Trusted by over {reviewStats.totalReviews}+ Central Valley homeowners</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Promotional Card */}
            <div className="lg:col-span-5 relative">
              {/* Glassmorphic promotional card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-28 h-28 rounded-full bg-teal/20 blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-28 h-28 rounded-full bg-sky-accent/10 blur-2xl pointer-events-none" />

                <div className="flex items-center space-x-2 text-gold-accent text-xs font-black uppercase tracking-widest mb-4">
                  <Zap className="w-4 h-4 fill-current animate-bounce" />
                  <span>Exclusive Web Coupon</span>
                </div>

                <h3 className="font-heading font-black text-2xl text-white tracking-tight leading-none mb-2">
                  $50 OFF Diagnostic <br />
                  <span className="text-sky-accent">& Service Repairs</span>
                </h3>
                
                <p className="text-xs text-slate-400 mb-6">
                  Save on any HVAC or plumbing repair. Lock in your discount immediately before it expires!
                </p>

                <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Your Promo Code</span>
                    <span className="text-lg font-mono font-black text-white tracking-widest">COMFORT50</span>
                  </div>
                  <span className="bg-teal/20 text-sky-accent font-bold text-[10px] uppercase px-2.5 py-1 rounded-lg border border-teal/40">
                    Active
                  </span>
                </div>

                {/* Micro Input Form */}
                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Enter Your Name" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-xs focus:outline-none focus:border-teal placeholder-slate-600"
                  />
                  <input 
                    type="tel" 
                    placeholder="Enter Phone Number" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-white text-xs focus:outline-none focus:border-teal placeholder-slate-600"
                  />
                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-teal to-teal-700 text-white font-black text-xs py-3 px-4 rounded-xl transition-all hover:scale-[1.01] shadow-lg shadow-teal/20"
                  >
                    Lock in my $50 Coupon
                  </button>
                </form>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Trust Bar Section */}
      <section className="bg-slate-900 border-t border-b border-slate-850 py-6 text-slate-300">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center items-center font-bold text-xs uppercase tracking-wider">
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-5 h-5 text-gold-accent fill-current" />
              <span>4.9 Stars Rating</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-teal" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Clock className="w-5 h-5 text-sky-accent" />
              <span>Same-Day Response</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <DollarSign className="w-5 h-5 text-teal" />
              <span>Financing Available</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex items-center justify-center space-x-2">
              <Heart className="w-5 h-5 text-red-500 fill-current" />
              <span>Family Owned</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Grid Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-4">
              <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                Our Services
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
                Premium HVAC & Plumbing Solutions
              </h2>
              <p className="text-slate-500 text-sm max-w-lg leading-relaxed">
                Click any of our core comfort service programs below to view dedicated scheduling rates and local support details.
              </p>
            </div>
            
            {/* Search Input */}
            <div className="w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search services (e.g. AC Repair)..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal shadow-sm placeholder-slate-400"
              />
            </div>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-slate-200">
            {[
              { id: "all", label: "All Services" },
              { id: "hvac", label: "HVAC Services" },
              { id: "plumbing", label: "Plumbing Services" },
              { id: "specialized", label: "Specialty & Restoration" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2.5 px-5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id 
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/10" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Services Cards Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => {
                const isHVAC = service.category === "hvac";
                const isPlumbing = service.category === "plumbing";
                
                return (
                  <motion.div
                    key={service.slug}
                    variants={itemVariants}
                    className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-teal/30 transition-all flex flex-col justify-between glow-card"
                  >
                    <div className="space-y-4">
                      {/* Icon */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center p-2.5 ${
                        isHVAC ? "bg-sky-50 text-sky-accent" : isPlumbing ? "bg-teal/5 text-teal" : "bg-gold-accent/5 text-gold-accent"
                      }`}>
                        {isHVAC ? <Snowflake className="w-full h-full" /> : isPlumbing ? <Droplet className="w-full h-full" /> : <Shield className="w-full h-full" />}
                      </div>
                      
                      <h3 className="font-heading font-black text-navy text-lg group-hover:text-teal transition-colors tracking-tight leading-tight">
                        {service.title}
                      </h3>
                      
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>

                    <Link 
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center space-x-1.5 text-teal hover:text-teal-700 font-bold text-xs pt-6 group/link"
                    >
                      <span>Explore Rates</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500 text-sm">
                No matching services found. Please try searching another keyword.
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                Our Guarantee
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight leading-none">
                Elevating Local Home Comfort Standards
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                At Balanced Comfort, we do not believe in short-cuts. We strive to offer an elite standard of plumbing and climate services that Visalia homeowners can rely on without hesitation.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-teal/10 text-teal flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <p className="text-sm text-slate-700 font-bold">100% Satisfaction Guarantee on all craftsmanship.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-teal/10 text-teal flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <p className="text-sm text-slate-700 font-bold">Fully licensed, background-checked local technicians.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-teal/10 text-teal flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <p className="text-sm text-slate-700 font-bold">Upfront flat-rate pricing with zero hidden surcharges.</p>
                </div>
              </div>
            </div>

            {/* Right Staggered Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "NATE Techs", desc: "Our technicians undergo background checks and NATE certification routines for safe, excellent skill.", icon: Users },
                { title: "Upfront Pricing", desc: "No hourly guessing games. We give you flat, clear rates before any tool touches your system.", icon: DollarSign },
                { title: "Same-Day Care", desc: "We deploy fully loaded diagnostic trucks rapidly to resolve most breakdowns on the first visit.", icon: Clock },
                { title: "Clean Workmanship", desc: "We protect your flooring, wear sanitary shoe covers, and clean up completely before we leave.", icon: ShieldCheck }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`bg-slate-50 border border-slate-150 p-6 rounded-2xl flex flex-col justify-between hover:border-teal/30 transition-all ${
                    idx % 2 === 1 ? "sm:translate-y-6" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-teal/15 text-teal flex items-center justify-center p-2.5 mb-4">
                    <item.icon className="w-full h-full" />
                  </div>
                  <div>
                    <h4 className="font-heading font-black text-navy text-base mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. About Preview Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(15,118,110,0.15),transparent)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image mock overlay */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-800 border border-slate-750 p-8 rounded-3xl shadow-2xl space-y-6 relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center font-heading font-black text-slate-950">
                    BC
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Balanced Comfort</h4>
                    <p className="text-[10px] text-slate-400">Visalia HVAC & Plumbing Experts</p>
                  </div>
                </div>
                
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "Our mission is simple: provide Central Valley families with unparalleled home services built on trust, complete transparency, and balanced heating, cooling, and water solutions."
                </p>

                <div className="flex items-center justify-between border-t border-slate-750 pt-4 text-xs font-bold text-teal">
                  <span>Tou Yang</span>
                  <span className="text-[10px] text-slate-400">Founder & CEO</span>
                </div>
              </div>
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-teal to-sky-accent rounded-3xl blur-md opacity-20" />
            </div>

            {/* Copy Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                Our Story
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-white tracking-tight leading-none">
                Deeply Rooted in Visalia & The Central Valley
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Balanced Comfort Cooling, Heating & Plumbing has served residential and commercial properties across Visalia, Tulare County, and the broader Central Valley with distinction. 
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                We believe in providing the level of customer care we would expect for our own families. Our technicians receive continuous training on high-efficiency heat pumps, modern tankless systems, water safety plumbing, and air filtration technology to ensure you always receive agency-level technical execution.
              </p>

              <div className="pt-4">
                <Link 
                  href="/about" 
                  className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-slate-750 transition-colors text-sm"
                >
                  <span>Read our complete history</span>
                  <ArrowRight className="w-4 h-4 text-sky-accent" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Service Areas Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
              Where We Work
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
              Our Primary Service Coverage Areas
            </h2>
            <p className="text-slate-500 text-sm md:text-base">
              Providing fast-response diagnostics and service calls throughout these Central Valley hubs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {serviceAreasData.map((area) => (
              <Link 
                key={area.slug}
                href="/service-areas" 
                className="bg-white border border-slate-200 p-6 rounded-2xl text-center hover:border-teal/30 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 text-teal flex items-center justify-center mx-auto mb-3 group-hover:bg-teal group-hover:text-white transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h4 className="font-heading font-bold text-navy text-sm group-hover:text-teal transition-colors">
                    {area.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1">{area.county}</p>
                </div>
                <span className="text-[10px] font-black text-teal uppercase tracking-widest mt-4 flex items-center justify-center space-x-1">
                  <span>View Details</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Financing Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-48 h-48 rounded-full bg-teal/20 blur-3xl pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="bg-gradient-to-r from-teal-950 to-slate-900 border border-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gold-accent/15 border border-gold-accent/40 rounded-full px-3 py-1 text-gold-accent font-black text-[10px] uppercase tracking-wide">
                <DollarSign className="w-3.5 h-3.5" />
                <span>0% APR Options Available</span>
              </div>
              <h3 className="font-heading font-black text-3xl md:text-4xl text-white tracking-tight leading-tight">
                Flexible Financing Plans Built to Protect Your Budget
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Upgrading your air conditioner or plumbing system shouldn't break your savings. We partner with elite home improvement financing programs to offer low monthly payments and 0% interest terms.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link 
                href="/financing" 
                className="flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-slate-950 font-black py-4 px-8 rounded-xl shadow-lg transition-all text-base"
              >
                <span>Check Your Payment Rate</span>
              </Link>
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-8 rounded-xl border border-slate-700 transition-all text-base"
              >
                <Phone className="w-5 h-5 text-sky-accent" />
                <span>Ask Financing Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Reviews/Testimonial Slider Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-4">
              <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                Reviews
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
                Verified 5-Star Central Valley Feedback
              </h2>
              <p className="text-slate-500 text-sm max-w-lg leading-relaxed">
                See why homeowners trust our honest diagnostic checks and high-quality workmanship.
              </p>
            </div>
            <Link 
              href="/reviews" 
              className="flex items-center space-x-1.5 text-teal hover:text-teal-700 font-bold text-sm"
            >
              <span>View all reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Testimonial slider layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviewsData.slice(0, 3).map((review) => (
              <div 
                key={review.id} 
                className="bg-slate-50 border border-slate-150 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-heading font-bold text-navy text-sm">{review.name}</h4>
                      <p className="text-[10px] text-slate-400 flex items-center mt-0.5">
                        <MapPin className="w-3 h-3 text-teal mr-1" />
                        <span>{review.location}</span>
                      </p>
                    </div>
                    <div className="flex space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-gold-accent fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-600 italic leading-relaxed">
                    "{review.text}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-teal bg-teal/10 px-2.5 py-1 rounded-lg">
                    Verified {review.service}
                  </span>
                  <span className="text-slate-400">
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
              How We Work
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
              3 Simple Steps to Balanced Comfort
            </h2>
            <p className="text-slate-500 text-sm">
              We make resolving your HVAC and plumbing issues completely seamless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
            
            {/* Step 1 */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl relative shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-center font-heading font-black text-slate-950 text-lg shadow-lg mb-6">
                1
              </div>
              <h4 className="font-heading font-extrabold text-navy text-lg mb-3">Schedule Service</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Contact our friendly coordinators online or by phone. We will set a precise same-day diagnostic slot that fits your schedule.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl relative shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-center font-heading font-black text-slate-950 text-lg shadow-lg mb-6">
                2
              </div>
              <h4 className="font-heading font-extrabold text-navy text-lg mb-3">Diagnose & Quote</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our certified technician inspects the system, pinpoints the error, and provides a flat-rate upfront repair quote before starting work.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl relative shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-center font-heading font-black text-slate-950 text-lg shadow-lg mb-6">
                3
              </div>
              <h4 className="font-heading font-extrabold text-navy text-lg mb-3">Relax in Comfort</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We perform the repair efficiently, clean up our workspace completely, and perform an efficiency check to restore perfect, balanced comfort.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 10. Emergency CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-red-650 to-red-800 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #0f172a 100%)" }}>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-red-650/20 blur-3xl pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 bg-red-500/20 border border-red-500/40 rounded-full px-3 py-1 text-red-400 text-[10px] font-black uppercase tracking-wider">
                Emergency Alert
              </div>
              <h3 className="font-heading font-black text-3xl md:text-4xl tracking-tight leading-none text-white">
                Stuck With a Burst Pipe or AC Failure?
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Do not let home damage spiral. Our highly rated emergency support team is standing by 24 hours a day to dispatch rapid local plumbers and HVAC techs.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-red-950 font-black py-4 px-8 rounded-xl shadow-lg transition-all text-base shrink-0"
              >
                <Phone className="w-5 h-5 text-red-600 animate-bounce" />
                <span>Call (559) 314-2471</span>
              </a>
              <Link 
                href="#contact-form-section" 
                className="flex items-center justify-center space-x-2 bg-slate-900/60 hover:bg-slate-900 border border-slate-700 text-white font-bold py-4 px-8 rounded-xl transition-all text-base shrink-0"
              >
                <span>Request Dispatcher</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact Section with Lead Form & Map */}
      <section id="contact-form-section" className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-6 bg-slate-50 border border-slate-150 p-8 rounded-3xl shadow-sm">
              <div className="space-y-4 mb-8">
                <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                  Secure Comfort
                </span>
                <h3 className="font-heading font-black text-2xl md:text-3xl text-navy tracking-tight leading-none">
                  Request High-End Home Service
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Fill in your information below to book our same-day repair slots or request a custom installation consultation.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Marcus Aurelius"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal placeholder-slate-400 shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="(559) 314-2471"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal placeholder-slate-400 shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="marcus@empire.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal placeholder-slate-400 shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Requested</label>
                      <select 
                        value={serviceNeeded}
                        onChange={(e) => setServiceNeeded(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal shadow-sm"
                      >
                        <option value="AC Repair">AC Repair & Tune-Up</option>
                        <option value="AC Installation">AC System Installation</option>
                        <option value="Plumbing Repair">General Plumbing Repair</option>
                        <option value="Water Heater">Water Heater Repair / Install</option>
                        <option value="Drain Cleaning">Drain Cleaning & Jetting</option>
                        <option value="Water Damage">Water Damage dry-out</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Additional details</label>
                    <textarea 
                      rows={4}
                      placeholder="Please describe your system issue or request here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-800 text-sm focus:outline-none focus:border-teal placeholder-slate-400 shadow-sm resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 text-white font-black py-4 px-6 rounded-xl shadow-lg shadow-teal/20 transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-5 h-5 text-sky-accent" />
                    <span>Send Booking Request</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center text-teal mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="font-heading font-black text-2xl text-navy">Request Received!</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>. Your scheduling request has been received. Our Visalia dispatch desk will call you at <strong>{phone}</strong> within the next 15 minutes to finalize your diagnostic appointment!
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl"
                  >
                    Send Another Request
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Address & Map Details */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
                  Our Office Location
                </span>
                <h3 className="font-heading font-black text-2xl md:text-3xl text-navy tracking-tight leading-none">
                  Balanced Comfort Office & Dispatch Hub
                </h3>
              </div>

              {/* Map Iframe */}
              <div className="h-72 w-full rounded-3xl overflow-hidden border border-slate-200 shadow-sm relative bg-slate-100">
                {/* Embed Map */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s14654052841449536200!2sBalanced+Comfort+Cooling,+Heating+%26+Plumbing!5e0!3m2!1sen!2sus!4v1716382000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy"
                  title="Balanced Comfort Visalia Location Map"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-600">
                <div className="space-y-2">
                  <h4 className="font-bold text-navy flex items-center">
                    <MapPin className="w-4.5 h-4.5 text-teal mr-1.5" />
                    <span>Office Address</span>
                  </h4>
                  <p className="pl-6">
                    145 S Dunworth St <br />
                    Visalia, CA 93292, USA
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-navy flex items-center">
                    <Phone className="w-4.5 h-4.5 text-teal mr-1.5" />
                    <span>Direct Numbers</span>
                  </h4>
                  <p className="pl-6">
                    Office: (559) 314-2471 <br />
                    24/7 Hotline: (559) 314-2471
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
