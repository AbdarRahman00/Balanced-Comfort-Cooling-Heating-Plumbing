"use client";

import React, { useState } from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Send, 
  CheckCircle2, 
  Calendar,
  Sparkles,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";

export default function ContactPage() {
  const [formType, setFormType] = useState<"standard" | "emergency">("standard");
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      message: "",
    });
    setSelectedService("");
    setIsSubmitted(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero / Header Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5">
              <Sparkles className="w-4 h-4 text-sky-accent animate-pulse" />
              <span className="text-xs font-black text-sky-accent uppercase tracking-wider">Fast Response Guaranteed</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Connect With <br />
              <span className="text-sky-accent font-black">Visalia's Top Techs</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Have an HVAC emergency or planning a plumbing upgrade? Reach out today. Our team is standing by to deliver upfront pricing, prompt dispatching, and 5-star service.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Contact Grid Wrap */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* 2. Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Office Details & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
              <h3 className="font-heading font-black text-2xl text-navy">Office Information</h3>
              <p className="text-sm text-slate-500">
                Stop by our main office or call us directly. We dispatch fully equipped service vehicles throughout Visalia and surrounding Central Valley communities.
              </p>
              
              <div className="space-y-4 pt-2">
                <a 
                  href="tel:5593142471" 
                  className="flex items-start space-x-4 p-3 bg-slate-50 rounded-2xl hover:bg-teal/5 border border-slate-100 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-sm">Call Now</h4>
                    <span className="text-teal font-black text-lg">(559) 314-2471</span>
                  </div>
                </a>

                <div className="flex items-start space-x-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-sm">Headquarters</h4>
                    <span className="text-slate-650 text-sm">145 S Dunworth St, Visalia, CA 93292</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-sm">Operating Hours</h4>
                    <p className="text-slate-650 text-xs mt-1">
                      <strong>Standard hours:</strong> Mon-Fri 7 AM - 6 PM | Sat-Sun 8 AM - 4 PM
                    </p>
                    <p className="text-teal font-bold text-xs mt-1">
                      🚨 24/7 Emergency Dispatch Available for Critical Issues
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-sm">Email Support</h4>
                    <span className="text-slate-650 text-sm">dispatch@balancedcomfort.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm overflow-hidden h-[350px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3209.6896263725656!2d-119.27838542352528!3d36.32791837241381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809531caea588267%3A0xcb32525164ef1a08!2s145%20S%20Dunworth%20St%2C%20Visalia%2C%20CA%2093292!5e0!3m2!1sen!2sus!4v1716380000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "1.25rem" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Balanced Comfort Visalia Location Map"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Premium Booking Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
            
            {/* Form Mode Toggle */}
            <div className="flex border border-slate-200 rounded-2xl p-1 bg-slate-50 mb-8">
              <button 
                type="button"
                onClick={() => setFormType("standard")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl text-sm font-black transition-all ${
                  formType === "standard" 
                    ? "bg-white text-navy shadow-sm" 
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                <Calendar className="w-4 h-4 text-teal" />
                <span>Standard Request</span>
              </button>
              <button 
                type="button"
                onClick={() => setFormType("emergency")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl text-sm font-black transition-all ${
                  formType === "emergency" 
                    ? "bg-red-50 text-red-650 shadow-sm border border-red-200" 
                    : "text-slate-500 hover:text-red-500"
                }`}
              >
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span>Emergency Service</span>
              </button>
            </div>

            {isSubmitted ? (
              <div className="py-16 text-center space-y-6 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center text-teal animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-3xl text-navy">Service Request Received!</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto">
                    {formType === "emergency" 
                      ? "🚨 Emergency alerts dispatched. Our lead coordinator is reviewing your details and will call you within 15 minutes." 
                      : "We've registered your request. One of our scheduling experts will contact you shortly to confirm your booking date."
                    }
                  </p>
                </div>
                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={handleReset} 
                    className="bg-slate-100 hover:bg-slate-200 text-navy font-bold py-3 px-6 rounded-xl transition-all"
                  >
                    Submit Another Request
                  </button>
                  <a 
                    href="tel:5593142471" 
                    className="bg-teal hover:bg-teal-700 text-white font-black py-3 px-6 rounded-xl transition-all flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Directly</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-heading font-black text-2xl text-navy">
                    {formType === "emergency" ? "🚨 Priority Dispatch Request" : "Request a Reliable Consultation"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {formType === "emergency" 
                      ? "Fields marked with (*) are critical for same-day dispatch." 
                      : "Provide details below, and we will schedule an appointment window tailored to you."
                    }
                  </p>
                </div>

                {formType === "emergency" && (
                  <div className="bg-red-50 border border-red-200 text-red-750 p-4 rounded-2xl flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <strong>Emergency Protocol Active:</strong> By selecting Emergency Service, your ticket is fast-tracked. Our local Visalia HVAC & Plumbing trucks are standing by. Standard after-hours dispatch fee may apply.
                    </div>
                  </div>
                )}

                {/* Customer Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-navy block">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-navy block">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="(559) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-navy block">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="johndoe@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-navy block">Service Location Address *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="123 E Main St, Visalia"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
                    />
                  </div>
                </div>

                {/* Service Types */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-navy block">What Service Do You Need?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      "AC Repair", "AC Installation", 
                      "Heating Service", "Plumbing Repair", 
                      "Water Heaters", "Drain Cleaning"
                    ].map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all ${
                          selectedService === service 
                            ? "bg-teal border-teal text-white shadow-sm" 
                            : "bg-slate-50 border-slate-200 text-slate-655 hover:bg-slate-100 hover:text-navy"
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-navy block">Describe Your Problem *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details about your cooling, heating, or plumbing issue..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal/50 focus:bg-white transition-all text-navy"
                  />
                </div>

                {/* Guarantees */}
                <div className="flex flex-wrap gap-4 text-slate-400 text-xs py-2">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4.5 h-4.5 text-teal" />
                    <span>NATE Certified Techs</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4.5 h-4.5 text-teal" />
                    <span>Upfront Flat Rates</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4.5 h-4.5 text-teal" />
                    <span>100% Satisfaction Guarantee</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-2xl font-black text-white shadow-md transition-all ${
                    formType === "emergency" 
                      ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-600" 
                      : "bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal"
                  } ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Ticket...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{formType === "emergency" ? "Dispatch Technician Immediately" : "Schedule My Service Visit"}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

