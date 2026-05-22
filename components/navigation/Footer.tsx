import React from "react";
import Link from "next/link";
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Shield,
  Award,
  DollarSign
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      {/* Centered container layout restricted to 1400px max-width */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Top Highlight Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-900 mb-12">
          <div className="flex items-center space-x-4 bg-slate-900/40 p-5 rounded-2xl border border-slate-900/60">
            <div className="p-3 bg-teal/10 rounded-xl text-sky-accent">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide">Call 24/7 Response</h4>
              <p className="text-lg text-white font-black">(559) 314-2471</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-slate-900/40 p-5 rounded-2xl border border-slate-900/60">
            <div className="p-3 bg-teal/10 rounded-xl text-sky-accent">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide">Local Office</h4>
              <p className="text-sm text-slate-300">145 S Dunworth St, Visalia, CA 93292</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-slate-900/40 p-5 rounded-2xl border border-slate-900/60">
            <div className="p-3 bg-teal/10 rounded-xl text-sky-accent">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide">Business Hours</h4>
              <p className="text-sm text-slate-300">Open 24/7 for Emergencies</p>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16">
          {/* Company Brief */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-between p-1.5 shadow-md">
                <svg viewBox="0 0 24 24" className="w-full h-full text-slate-950 fill-current">
                  <path d="M12 2a4 4 0 0 0-4 4c0 3.3 4 8 4 8s4-4.7 4-8a4 4 0 0 0-4-4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-8 7c0-2 4-3 8-3s8 1 8 3v3H4v-3z" />
                </svg>
              </div>
              <span className="font-heading font-extrabold text-lg text-white tracking-tight leading-none">
                BALANCED <span className="text-sky-accent">COMFORT</span>
              </span>
            </Link>
            
            <p className="text-sm leading-relaxed text-slate-400">
              Balanced Comfort is the Central Valley's leading premium home service contractor. We deliver top-rated heating, cooling, plumbing, and restoration systems tailored with honesty and professional care.
            </p>

            {/* Certifications and Badges */}
            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-1.5 text-xs text-slate-300 font-semibold bg-slate-900 py-1.5 px-3 rounded-xl border border-slate-900">
                <Shield className="w-4 h-4 text-teal" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-slate-300 font-semibold bg-slate-900 py-1.5 px-3 rounded-xl border border-slate-900">
                <Award className="w-4 h-4 text-gold-accent" />
                <span>4.9 Star Rated</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href="https://www.facebook.com/BalancedComfortFresno/posts/heres-why-balanced-comfort-is-the-best-hvac-and-plumbing-contractor-in-the-centr/538910588262985/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-accent hover:text-white flex items-center justify-center transition-all text-slate-400"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/thestoryoftou/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-accent hover:text-white flex items-center justify-center transition-all text-slate-400"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/tkyang91" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-accent hover:text-white flex items-center justify-center transition-all text-slate-400"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: HVAC Services */}
          <div>
            <h4 className="text-white font-heading font-extrabold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-900">
              HVAC Services
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/services/ac-repair" className="hover:text-sky-accent transition-colors">AC Repair</Link></li>
              <li><Link href="/services/ac-installation" className="hover:text-sky-accent transition-colors">AC Installation</Link></li>
              <li><Link href="/services/heating-repair" className="hover:text-sky-accent transition-colors">Heating Repair</Link></li>
              <li><Link href="/services/furnace-installation" className="hover:text-sky-accent transition-colors">Furnace Install</Link></li>
              <li><Link href="/services/heat-pump-services" className="hover:text-sky-accent transition-colors">Heat Pumps</Link></li>
              <li><Link href="/services/indoor-air-quality" className="hover:text-sky-accent transition-colors">Air Purification</Link></li>
            </ul>
          </div>

          {/* Column 3: Plumbing Services */}
          <div>
            <h4 className="text-white font-heading font-extrabold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-900">
              Plumbing Services
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/services/plumbing-repair" className="hover:text-sky-accent transition-colors">Plumbing Repair</Link></li>
              <li><Link href="/services/drain-cleaning" className="hover:text-sky-accent transition-colors">Drain Cleaning</Link></li>
              <li><Link href="/services/water-heater-repair" className="hover:text-sky-accent transition-colors">Water Heater Repair</Link></li>
              <li><Link href="/services/tankless-water-heater" className="hover:text-sky-accent transition-colors">Tankless Systems</Link></li>
              <li><Link href="/services/leak-detection" className="hover:text-sky-accent transition-colors">Leak Detection</Link></li>
              <li><Link href="/services/sewer-line-repair" className="hover:text-sky-accent transition-colors">Sewer Line Repair</Link></li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="text-white font-heading font-extrabold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-900">
              Company
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/about" className="hover:text-sky-accent transition-colors">About Us</Link></li>
              <li><Link href="/service-areas" className="hover:text-sky-accent transition-colors">Service Areas</Link></li>
              <li><Link href="/financing" className="hover:text-sky-accent transition-colors">Financing Plans</Link></li>
              <li><Link href="/reviews" className="hover:text-sky-accent transition-colors">Reviews & Proof</Link></li>
              <li><Link href="/blog" className="hover:text-sky-accent transition-colors">Latest Blog</Link></li>
              <li><Link href="/contact" className="hover:text-sky-accent transition-colors">Contact Office</Link></li>
            </ul>
          </div>
        </div>

        {/* Lower Banner: Financing Spotlight */}
        <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gold-accent/10 rounded-xl text-gold-accent">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h5 className="text-white font-bold text-sm">Flexible Payment Plans & Financing Available</h5>
              <p className="text-xs text-slate-400">Low monthly options and 0% APR programs for new installations.</p>
            </div>
          </div>
          <Link 
            href="/financing" 
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2.5 px-5 rounded-xl border border-slate-700 transition-all shrink-0"
          >
            Calculate Monthly Payments
          </Link>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-900 text-xs text-slate-500">
          <p>© {currentYear} Balanced Comfort Cooling, Heating & Plumbing. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/contact" className="hover:underline">Privacy Policy</Link>
            <Link href="/contact" className="hover:underline">Terms of Service</Link>
            <Link href="/contact" className="hover:underline">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
