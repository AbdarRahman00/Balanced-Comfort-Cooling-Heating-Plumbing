import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { servicesData } from "@/lib/data/services";
import { reviewsData } from "@/lib/data/reviews";
import { 
  Phone, 
  Calendar, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight,
  ShieldAlert,
  Star,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  MapPin,
  Clock
} from "lucide-react";
import ClientAccordion from "./ClientAccordion"; // Custom light client component for FAQs

type Params = Promise<{ slug: string }>;

interface PageProps {
  params: Params;
}

// 1. Dynamic SEO Metadata Generation (Next.js 15 Standard)
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) {
    return {
      title: "Service Not Found | Balanced Comfort",
      description: "Service is not found or has been moved."
    };
  }
  return {
    title: service.seoTitle,
    description: service.seoDesc,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDesc,
      url: `https://balancedcomfort.com/services/${service.slug}`,
      siteName: "Balanced Comfort",
    }
  };
}

// 2. Static Parameters generation at compile-time (SSG optimization)
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug: slug,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  // Dynamically select background image based on category
  const bgImages = {
    hvac: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    plumbing: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
    specialized: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
  };
  const heroBgImage = bgImages[service.category as keyof typeof bgImages] || bgImages.specialized;

  // Get service-related customer reviews (fallback to default if none)
  const relatedReviews = reviewsData.filter(r => r.service.toLowerCase().includes(service.title.toLowerCase()) || r.service.toLowerCase().includes("ac")).slice(0, 2);

  // Get related services in the same category
  const relatedServices = Object.values(servicesData)
    .filter(s => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  // Micro-Data Schemas (JSON-LD)
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://balancedcomfort.com/#local-business",
        "name": "Balanced Comfort Cooling, Heating & Plumbing",
        "telephone": "(559) 314-2471",
        "url": "https://balancedcomfort.com",
        "logo": "https://balancedcomfort.com/images/logo.png",
        "image": "https://balancedcomfort.com/images/hero-bg.jpg",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "145 S Dunworth St",
          "addressLocality": "Visalia",
          "addressRegion": "CA",
          "postalCode": "93292",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 36.3262,
          "longitude": -119.2687
        },
        "priceRange": "$$",
        "areaServed": ["Visalia", "Fresno", "Clovis", "Tulare", "Hanford", "Madera", "Dinuba", "Selma"]
      },
      {
        "@type": "Service",
        "@id": `https://balancedcomfort.com/services/${service.slug}/#service`,
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@type": "LocalBusiness",
          "name": "Balanced Comfort Cooling, Heating & Plumbing"
        }
      },
      {
        "@type": "FAQPage",
        "@id": `https://balancedcomfort.com/services/${service.slug}/#faq`,
        "mainEntity": service.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      {/* Inject JSON-LD Schema Markup into Document */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* 1. Service Hero Section */}
      <section className="relative overflow-hidden bg-gradient-premium pt-32 pb-20 lg:pt-40 lg:pb-28 text-white">
        {/* Dynamic Category Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url('${heroBgImage}')` }}
        />
        {/* Decorative Grid Overlay for premium feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(15,118,110,0.25),transparent)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Top Indicator */}
            <div className="inline-flex items-center space-x-2 bg-teal/20 border border-teal/40 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-accent animate-pulse" />
              <span className="text-xs font-bold text-sky-accent uppercase tracking-wider">
                Expert {service.category === "hvac" ? "HVAC" : service.category === "plumbing" ? "Plumbing" : "Specialty"} in Visalia & Central Valley
              </span>
            </div>

            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 leading-[1.1]">
              {service.title} <span className="text-sky-accent">in Visalia, CA</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8">
              {service.shortDescription} High-end workmanship and upfront pricing backed by 5-star customer ratings.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-teal to-teal-700 hover:from-teal-700 hover:to-teal text-white font-black py-4 px-8 rounded-xl shadow-xl shadow-teal/20 transition-all text-base"
              >
                <Calendar className="w-5 h-5 text-sky-accent" />
                <span>Schedule Online Service</span>
              </Link>
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-8 rounded-xl border border-slate-700 transition-all text-base"
              >
                <Phone className="w-5 h-5 text-sky-accent" />
                <span>Call (559) 314-2471</span>
              </a>
            </div>

            {/* Quick Trust Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 mt-12 border-t border-slate-800/80 text-xs font-bold uppercase tracking-wide text-slate-400">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-teal" />
                <span>Same-Day Response</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-gold-accent fill-current" />
                <span>4.9 Star Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-sky-accent" />
                <span>Licensed Technicians</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-teal" />
                <span>0% APR Financing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Common Problems & Overview Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Overview Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 text-teal font-heading font-black text-xs uppercase tracking-widest">
                <span>Overview</span>
              </div>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight leading-none">
                Professional, Customer-First {service.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We believe in providing the absolute best customer experience. That means when you book a repair or installation, you get on-time arrivals, pristine cleanliness in your home, and completely honest technicians who will never try to upsell you on repairs you do not need.
              </p>

              {/* Action Banner */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-between gap-4 mt-8">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-teal/10 rounded-xl text-sky-accent">
                    <Clock className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Need Help Immediately?</h4>
                    <p className="text-xs text-slate-400">Emergency dispatchers are standing by 24/7.</p>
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

            {/* Common Problems Checklist */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-lg text-navy tracking-tight leading-none">
                    Common Problems We Solve
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">If you notice these, give us a call today</p>
                </div>
              </div>

              <ul className="space-y-4">
                {service.problems.map((prob, idx) => (
                  <li key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2 shrink-0" />
                    <span className="text-sm text-slate-700 font-medium leading-relaxed">{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Benefits & Value Proposition Section */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
              Why Balanced Comfort
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
              Premium Benefits Built For You
            </h2>
            <p className="text-slate-500 text-sm md:text-base">
              We stand behind our workmanship with guarantees that make your decision completely stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-150 p-6 rounded-2xl flex items-start space-x-4 hover:border-teal/30 transition-all shadow-sm">
                <div className="p-2 bg-teal/10 rounded-xl text-teal shrink-0">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-navy text-base tracking-tight mb-2">
                    Professional Guarantee #{idx + 1}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {benefit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Timeline Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">
              Our 3-Step Process
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight">
              How We Restore Your Comfort
            </h2>
            <p className="text-slate-500 text-sm md:text-base">
              A clean, clear path to restoring perfect comfort back to your house.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {service.process.map((step, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-8 rounded-3xl relative shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 -mr-3 -mt-3 w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal to-sky-accent flex items-center justify-center font-heading font-black text-slate-950 text-lg shadow-lg">
                  {idx + 1}
                </div>
                <h4 className="font-heading font-extrabold text-navy text-lg tracking-tight mb-3">
                  {idx === 0 ? "Book & Schedule" : idx === 1 ? "Diagnose & Price" : "Execute & Relax"}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Accordion FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Header */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 text-teal font-heading font-black text-xs uppercase tracking-widest">
                <HelpCircle className="w-4 h-4 text-sky-accent" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-navy tracking-tight leading-none">
                Got Questions About {service.title}? We Have Answers.
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                If you have other concerns or need custom information, feel free to call our friendly customer support team anytime! We are always ready to help.
              </p>
              <div className="pt-4">
                <a 
                  href="tel:5593142471" 
                  className="inline-flex items-center space-x-2 bg-slate-900 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-slate-800 transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-sky-accent" />
                  <span>Call Support Desk</span>
                </a>
              </div>
            </div>

            {/* Right Accordion Content */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-150 p-6 md:p-8 rounded-3xl">
              <ClientAccordion faqs={service.faqs} />
            </div>

          </div>
        </div>
      </section>

      {/* 6. Local Social Proof Testimonial Quote Section */}
      {relatedReviews.length > 0 && (
        <section className="py-20 bg-gradient-premium text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.1),transparent)] pointer-events-none" />
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10 text-center">
            <span className="text-sky-accent font-heading font-black text-xs uppercase tracking-widest">
              Verified Social Proof
            </span>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-white tracking-tight mt-3 mb-12">
              What Local Homeowners Are Saying
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedReviews.map((rev) => (
                <div key={rev.id} className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-sm text-white">{rev.name}</h4>
                      <p className="text-[11px] text-slate-400 flex items-center mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-teal mr-1" />
                        <span>{rev.location}</span>
                      </p>
                    </div>
                    <div className="flex space-x-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-gold-accent fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 italic leading-relaxed">
                    "{rev.text}"
                  </p>
                  <span className="inline-block text-[11px] font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-lg">
                    Verified {rev.service}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Related Services Section */}
      {relatedServices.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-teal font-heading font-black text-xs uppercase tracking-widest">Related Solutions</span>
                <h3 className="font-heading font-black text-2xl md:text-3xl text-navy tracking-tight mt-1">
                  Other Services in This Category
                </h3>
              </div>
              <Link 
                href="/services" 
                className="flex items-center space-x-1.5 text-teal hover:text-teal-700 font-bold text-sm"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((rel) => (
                <Link 
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group bg-slate-50 border border-slate-150 p-6 rounded-2xl hover:bg-white hover:border-teal/30 hover:shadow-lg transition-all"
                >
                  <span className="inline-block text-[10px] font-extrabold text-teal uppercase tracking-widest mb-3">
                    {rel.category === "hvac" ? "HVAC EXPERT" : "PLUMBING EXPERT"}
                  </span>
                  <h4 className="font-heading font-black text-navy text-lg tracking-tight mb-2 group-hover:text-teal transition-colors">
                    {rel.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
                    {rel.shortDescription}
                  </p>
                  <span className="flex items-center space-x-1 text-teal font-bold text-xs">
                    <span>Learn details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Call To Action Banner */}
      <section className="py-16 bg-gradient-to-r from-teal to-teal-700 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-44 h-44 rounded-full bg-sky-accent/20 blur-3xl pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <h3 className="font-heading font-black text-3xl md:text-4xl text-white tracking-tight leading-none mb-3">
                Secure Premium {service.title} Solutions Today
              </h3>
              <p className="text-sm md:text-base text-slate-100 leading-relaxed">
                Contact the Balanced Comfort team today to book your expert diagnostics or install estimate in Visalia and surrounding Central Valley areas.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link 
                href="/contact" 
                className="flex items-center justify-center space-x-2 bg-slate-950 hover:bg-slate-900 text-white font-black py-4 px-8 rounded-xl shadow-xl transition-colors"
              >
                <Calendar className="w-5 h-5 text-sky-accent" />
                <span>Schedule Online</span>
              </Link>
              <a 
                href="tel:5593142471" 
                className="flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-teal-800 font-bold py-4 px-8 rounded-xl shadow-md transition-colors"
              >
                <Phone className="w-5 h-5 text-sky-accent" />
                <span>Call (559) 314-2471</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
