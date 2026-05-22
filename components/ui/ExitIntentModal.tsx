"use client";

import React, { useState, useEffect } from "react";
import { X, Gift, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("AC Repair");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Only register listener on desktop viewports
    if (window.innerWidth < 1024) return;

    // Check localStorage to avoid repeated prompts in the same session
    const isShown = sessionStorage.getItem("exitIntentShown");
    if (isShown) {
      setHasTriggered(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if cursor goes above the viewport top edge
      if (e.clientY < 10 && !hasTriggered) {
        setIsOpen(true);
        setHasTriggered(true);
        sessionStorage.setItem("exitIntentShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasTriggered]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          {/* Backdrop click close */}
          <div className="absolute inset-0" onClick={handleClose} />

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative max-w-lg w-full z-10 overflow-hidden"
          >
            {/* Glow Background Accent */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 rounded-full bg-teal/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-36 h-36 rounded-full bg-sky-accent/10 blur-3xl" />

            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div className="space-y-6">
                {/* Header Icon */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gold-accent/10 flex items-center justify-center text-gold-accent">
                    <Gift className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest font-black text-gold-accent">Wait! Special Local Offer</span>
                    <h3 className="text-white font-heading font-black text-2xl tracking-tight leading-none mt-1">
                      Get $50 Off Any Repair
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Before you leave, grab this **exclusive $50 discount** on any heating, cooling, or plumbing repair service. Fill in your contact info to secure your promo code!
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Marcus Aurelius" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-teal"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. (559) 314-2471" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-teal"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Service Needed</label>
                    <select 
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-teal"
                    >
                      <option value="AC Repair">AC Repair & Maintenance</option>
                      <option value="Plumbing Repair">General Plumbing Repair</option>
                      <option value="Water Heater">Water Heater Repair / Install</option>
                      <option value="Drain Cleaning">Drain Cleaning & Sewer</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 text-white font-bold py-3 px-5 rounded-xl shadow-lg shadow-teal/20 transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4 text-sky-accent" />
                    <span>Secure My $50 Coupon</span>
                  </button>
                </form>

                <p className="text-[10px] text-slate-500 text-center">
                  *Cannot be combined with other offers. Valid on residential repairs only.
                </p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center text-sky-accent mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-white font-heading font-black text-2xl tracking-tight leading-none">
                  Your $50 Off is Secured!
                </h3>
                <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{name}</strong>! We have locked in your discount code. A member of the Balanced Comfort team will call you shortly at <strong>{phone}</strong> to confirm your slot!
                </p>
                <button 
                  onClick={handleClose}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-6 rounded-xl border border-slate-700 mt-2"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
