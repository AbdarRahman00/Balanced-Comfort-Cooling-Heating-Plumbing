"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { servicesData } from "@/lib/data/services";
import { 
  Phone, 
  Menu, 
  X, 
  ChevronDown, 
  Calendar, 
  Clock, 
  Shield, 
  Snowflake, 
  Flame, 
  Droplet,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSubCategory, setMobileSubCategory] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll effect for glassmorphic navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(false);
    setMobileServicesOpen(false);
    setMobileSubCategory(null);
  }, [pathname]);

  const hvacServices = Object.values(servicesData).filter(s => s.category === "hvac");
  const plumbingServices = Object.values(servicesData).filter(s => s.category === "plumbing");
  const specializedServices = Object.values(servicesData).filter(s => s.category === "specialized");

  const categories = [
    { title: "HVAC Services", slug: "hvac", items: hvacServices, icon: Snowflake },
    { title: "Plumbing Services", slug: "plumbing", items: plumbingServices, icon: Droplet },
    { title: "Specialty Services", slug: "specialized", items: specializedServices, icon: Shield }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-3" 
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-between p-2 shadow-md shadow-teal/20 transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-full h-full text-slate-950 fill-current">
                {/* Custom balancing scales + droplet + temperature lines */}
                <path d="M12 2a4 4 0 0 0-4 4c0 3.3 4 8 4 8s4-4.7 4-8a4 4 0 0 0-4-4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-8 7c0-2 4-3 8-3s8 1 8 3v3H4v-3z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg md:text-xl tracking-tight text-white leading-none">
                BALANCED <span className="text-sky-accent">COMFORT</span>
              </span>
              <span className="text-[10px] tracking-widest text-teal font-semibold uppercase">
                Cooling, Heating & Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Home
            </Link>
            
            <Link 
              href="/about" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/about" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              About
            </Link>

            {/* Services Mega-Menu Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown(true)}
              onMouseLeave={() => setActiveDropdown(false)}
            >
              <button 
                className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-sky-accent focus:outline-none ${
                  pathname.startsWith("/services") ? "text-sky-accent" : "text-slate-200"
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown ? "rotate-180" : ""}`} />
              </button>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[920px] z-50"
                  >
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8 grid grid-cols-3 gap-8">
                      {categories.map((cat, idx) => (
                        <div key={idx} className="flex flex-col border-r border-slate-800/60 last:border-r-0 pr-4 last:pr-0">
                          <div className="flex items-center space-x-2 text-teal font-heading font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                            <cat.icon className="w-4 h-4 text-sky-accent" />
                            <span>{cat.title}</span>
                          </div>
                          
                          <div className="flex flex-col space-y-1">
                            {cat.items.map((serv) => (
                              <Link 
                                key={serv.slug}
                                href={`/services/${serv.slug}`}
                                className="group/item flex items-center space-x-2 py-1 px-2 rounded-lg hover:bg-slate-800/40 transition-colors"
                              >
                                <ChevronRight className="w-3 h-3 text-slate-500 group-hover/item:text-sky-accent transition-colors" />
                                <span className="text-slate-200 text-xs font-semibold group-hover/item:text-white transition-colors">
                                  {serv.title}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              href="/service-areas" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/service-areas" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Service Areas
            </Link>

            <Link 
              href="/financing" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/financing" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Financing
            </Link>

            <Link 
              href="/reviews" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/reviews" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Reviews
            </Link>

            <Link 
              href="/blog" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/blog" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Blog
            </Link>

            <Link 
              href="/contact" 
              className={`text-sm font-medium transition-colors hover:text-sky-accent ${
                pathname === "/contact" ? "text-sky-accent" : "text-slate-200"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:5593142471" 
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-all border border-slate-700 text-sm"
            >
              <Phone className="w-4 h-4 text-sky-accent" />
              <span>(559) 314-2471</span>
            </a>
            <Link 
              href="/contact" 
              className="flex items-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal hover:scale-[1.02] text-white font-bold py-2.5 px-5 rounded-xl shadow-lg shadow-teal/20 transition-all text-sm"
            >
              <Calendar className="w-4 h-4 text-sky-accent" />
              <span>Schedule Service</span>
            </Link>
          </div>

          {/* Mobile Navigation Trigger Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-teal"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-slate-900 border-t border-slate-800 overflow-hidden shadow-2xl absolute left-0 right-0 top-full max-h-[85vh] overflow-y-auto"
          >
            <div className="p-6 flex flex-col space-y-6">
              {/* Primary Links */}
              <div className="flex flex-col space-y-4">
                <Link 
                  href="/" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Home
                </Link>
                
                <Link 
                  href="/about" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/about" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  About
                </Link>

                {/* Mobile Services Accordion */}
                <div className="flex flex-col">
                  <button 
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className={`flex items-center justify-between text-base font-semibold pb-1 border-b border-slate-800/60 focus:outline-none ${
                      pathname.startsWith("/services") ? "text-sky-accent" : "text-slate-300"
                    }`}
                  >
                    <span>Our Services</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-2 pr-2 py-2 flex flex-col space-y-3 bg-slate-950/40 rounded-xl mt-2 border border-slate-800/40"
                      >
                        {categories.map((cat) => (
                          <div key={cat.slug} className="flex flex-col">
                            <button
                              onClick={() => setMobileSubCategory(mobileSubCategory === cat.slug ? null : cat.slug)}
                              className="flex items-center justify-between text-sm font-bold text-teal py-1.5 focus:outline-none"
                            >
                              <div className="flex items-center space-x-2">
                                <cat.icon className="w-4 h-4 text-sky-accent" />
                                <span>{cat.title}</span>
                              </div>
                              <ChevronDown className={`w-4 h-4 transition-transform ${mobileSubCategory === cat.slug ? "rotate-180" : ""}`} />
                            </button>

                            <AnimatePresence>
                              {mobileSubCategory === cat.slug && (
                                <motion.div 
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="pl-4 border-l border-slate-800 flex flex-col space-y-2 mt-1 py-1"
                                >
                                  {cat.items.map((serv) => (
                                    <Link 
                                      key={serv.slug}
                                      href={`/services/${serv.slug}`}
                                      className="text-slate-400 text-xs py-1 hover:text-white transition-colors"
                                    >
                                      {serv.title}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link 
                  href="/service-areas" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/service-areas" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Service Areas
                </Link>

                <Link 
                  href="/financing" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/financing" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Financing
                </Link>

                <Link 
                  href="/reviews" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/reviews" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Reviews
                </Link>

                <Link 
                  href="/blog" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/blog" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Blog
                </Link>

                <Link 
                  href="/contact" 
                  className={`text-base font-semibold pb-1 border-b border-slate-800/60 ${
                    pathname === "/contact" ? "text-sky-accent" : "text-slate-300"
                  }`}
                >
                  Contact
                </Link>
              </div>

              {/* Conversion Buttons */}
              <div className="flex flex-col space-y-3 pt-4 border-t border-slate-800">
                <a 
                  href="tel:5593142471" 
                  className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl border border-slate-700 w-full"
                >
                  <Phone className="w-5 h-5 text-sky-accent" />
                  <span>Call (559) 314-2471</span>
                </a>
                <Link 
                  href="/contact" 
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg w-full"
                >
                  <Calendar className="w-5 h-5 text-sky-accent" />
                  <span>Book Online Service</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
