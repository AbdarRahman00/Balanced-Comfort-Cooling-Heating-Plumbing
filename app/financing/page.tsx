"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  DollarSign, 
  CheckCircle, 
  ShieldCheck, 
  HelpCircle, 
  Calculator, 
  Clock, 
  ArrowRight,
  Phone,
  Calendar
} from "lucide-react";

export default function FinancingPage() {
  // Calculator State
  const [projectCost, setProjectCost] = useState(8500);
  const [termMonths, setTermMonths] = useState(84); // 7 years default
  const [apr, setApr] = useState(6.99); // standard promo APR
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Amortization Formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
  useEffect(() => {
    const P = projectCost;
    const n = termMonths;
    const r = apr / 100 / 12; // monthly rate

    if (apr === 0) {
      setMonthlyPayment(Math.round(P / n));
      return;
    }

    const calculated = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthlyPayment(Math.round(calculated));
  }, [projectCost, termMonths, apr]);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-28 pb-16 lg:pt-36 lg:pb-24 text-white">
        {/* Background Image & Grid Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        
        {/* Centered 1400px container */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 bg-gold-accent/15 border border-gold-accent/40 rounded-full px-4 py-1">
              <DollarSign className="w-4 h-4 text-gold-accent" />
              <span className="text-xs font-black text-gold-accent uppercase tracking-wider">Flexible Payments</span>
            </div>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight leading-none text-white">
              Comfort Today, <br />
              <span className="text-sky-accent font-black">Pay Over Time</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Don't put off essential cooling, heating, or plumbing repairs. With our flexible home improvement financing plans, you can protect your savings and split your investment into low monthly payments.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-3.5 px-6 rounded-xl transition-all"
              >
                <span>Apply for Financing</span>
              </Link>
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-slate-700 transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-sky-accent" />
                <span>(559) 314-2471</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Calculator & Features Grid Wrap */}
      <div className="py-16 bg-slate-50">

      {/* 2. Calculator & Features Grid */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Interactive Calculator Box */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-8">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-xl text-navy">Monthly Payment Calculator</h3>
                <p className="text-xs text-slate-400 mt-0.5">Estimate your financing payment based on project costs</p>
              </div>
            </div>

            {/* Slider 1: Project Cost */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-slate-500 uppercase tracking-wide">Total Estimated Cost</span>
                <span className="text-lg font-black text-navy">${projectCost.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min={1000} 
                max={25000} 
                step={500} 
                value={projectCost}
                onChange={(e) => setProjectCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>$1,000 (AC Repair / Flush)</span>
                <span>$25,000+ (Full system + repiping)</span>
              </div>
            </div>

            {/* Selector 2: Loan Term */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Select Payment Term</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "3 Years (36 mo)", val: 36 },
                  { label: "5 Years (60 mo)", val: 60 },
                  { label: "7 Years (84 mo)", val: 84 },
                  { label: "10 Years (120 mo)", val: 120 }
                ].slice(1).map((term) => (
                  <button
                    key={term.val}
                    onClick={() => setTermMonths(term.val)}
                    className={`py-3 px-4 rounded-xl text-xs font-black transition-all ${
                      termMonths === term.val 
                        ? "bg-slate-900 text-white shadow-md" 
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {term.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector 3: Interest Rates */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Select Estimated APR Program</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "0% APR Special", val: 0 },
                  { label: "6.99% Promo", val: 6.99 },
                  { label: "9.99% Standard", val: 9.99 }
                ].map((rate) => (
                  <button
                    key={rate.val}
                    onClick={() => setApr(rate.val)}
                    className={`py-3 px-4 rounded-xl text-xs font-black transition-all ${
                      apr === rate.val 
                        ? "bg-slate-900 text-white shadow-md" 
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {rate.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculation Result Dashboard */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-[10px] text-teal uppercase tracking-widest font-black block">Estimated Monthly Payment</span>
                <span className="text-4xl font-heading font-black text-white leading-none mt-1">
                  ${monthlyPayment}
                  <span className="text-xs text-slate-400 font-normal"> / month</span>
                </span>
              </div>
              <Link 
                href="/contact" 
                className="bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-3 px-5 rounded-xl transition-all shadow-lg shadow-teal/20 text-xs tracking-wide uppercase shrink-0"
              >
                Apply To Qualify
              </Link>
            </div>
            
            <p className="text-[10px] text-slate-400 leading-relaxed text-center">
              *Calculations are estimates only and do not constitute an offer to lend. Actual interest rates, terms, and payments are subject to credit approval and specific program conditions.
            </p>
          </div>

          {/* Features Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">Why Finance</span>
              <h2 className="font-heading font-black text-2xl md:text-3xl text-navy tracking-tight leading-tight">
                Financing Built to Work For You
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                We believe that premium home comfort should never be an financial stress. Our vetted lending partners provide excellent terms and safe, fast approvals.
              </p>
            </div>

            {/* Bullet Points */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-teal/10 rounded-xl text-teal mt-0.5 shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-navy text-sm">Instant Soft Credit Checks</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Check your eligibility without affecting your credit rating. Vetted approvals occur within minutes.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-teal/10 rounded-xl text-teal mt-0.5 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-navy text-sm">Zero Money Down Programs</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Many of our financing models feature $0 down options, letting you get your cooling or plumbing fixed immediately.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-teal/10 rounded-xl text-teal mt-0.5 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-navy text-sm">No Prepayment Penalties</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1">
                    Pay off your loan balance as early as you want without being penalized with hidden fees or charges.
                  </p>
                </div>
              </div>
            </div>

            {/* Diagnostic call banner */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl flex items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-teal/10 rounded-xl text-sky-accent">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Questions?</h4>
                  <p className="text-xs text-slate-400">Speak to our financing coordinators.</p>
                </div>
              </div>
              <a 
                href="tel:5593142471" 
                className="bg-teal hover:bg-teal-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md transition-colors"
              >
                Call Now
              </a>
            </div>

          </div>

        </div>
      </section>
      </div>

    </div>
  );
}
