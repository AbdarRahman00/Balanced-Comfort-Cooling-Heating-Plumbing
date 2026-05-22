import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogData } from "@/lib/data/blog";
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft,
  Share2,
  Bookmark,
  MessageSquare,
  Sparkles,
  Phone,
  ShieldCheck
} from "lucide-react";

type Params = Promise<{ slug: string }>;

interface PageProps {
  params: Params;
}

// 1. Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Article Not Found | Balanced Comfort",
      description: "This blog article is not found or has been moved."
    };
  }
  return {
    title: `${post.title} | Balanced Comfort Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://balancedcomfort.com/blog/${post.slug}`,
      siteName: "Balanced Comfort",
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    }
  };
}

// 2. Pre-render blog posts at build-time (SSG optimization)
export async function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get related/recent posts excluding current one
  const recentPosts = blogData
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  // Micro-Data Schema (JSON-LD)
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `https://balancedcomfort.com/blog/${post.slug}/#article`,
        "headline": post.title,
        "description": post.excerpt,
        "datePublished": post.date,
        "dateModified": post.date,
        "author": {
          "@type": "Person",
          "name": post.author,
          "jobTitle": "CEO",
          "worksFor": {
            "@type": "Organization",
            "name": "Balanced Comfort Cooling, Heating & Plumbing"
          }
        },
        "publisher": {
          "@type": "Organization",
          "name": "Balanced Comfort Cooling, Heating & Plumbing",
          "logo": {
            "@type": "ImageObject",
            "url": "https://balancedcomfort.com/images/logo.png"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `https://balancedcomfort.com/blog/${post.slug}`
        }
      }
    ]
  };

  return (
    <>
      {/* Inject JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="pt-28 pb-12 lg:pt-36 bg-slate-50 min-h-screen">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          
          {/* Back to Blog Link */}
          <div className="mb-6">
            <Link 
              href="/blog" 
              className="inline-flex items-center space-x-2 text-teal hover:text-teal-700 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Full Article Body */}
            <article className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm space-y-8">
              
              {/* Header Info */}
              <div className="space-y-4">
                <span className="bg-teal/10 text-teal text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block">
                  {post.category}
                </span>
                
                <h1 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight text-navy leading-[1.1]">
                  {post.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 pt-2 border-b border-slate-100 pb-6 text-slate-400 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                      <User className="w-4 h-4 text-teal" />
                    </div>
                    <span className="font-bold text-navy">{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Excerpt Banner */}
              <div className="bg-slate-50 border-l-4 border-teal p-5 rounded-r-2xl italic text-slate-650 text-sm leading-relaxed">
                "{post.excerpt}"
              </div>

              {/* Core Content */}
              <div className="prose prose-slate max-w-none text-slate-700 text-sm md:text-base leading-relaxed space-y-6">
                {post.content.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Informational Action Card inside post */}
              <div className="bg-gradient-premium text-white p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-xl mt-8">
                <div className="absolute inset-0 bg-teal/10 pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center space-x-1.5 bg-teal/20 border border-teal/40 rounded-full px-3 py-1">
                    <Sparkles className="w-3.5 h-3.5 text-sky-accent" />
                    <span className="text-[10px] font-black uppercase text-sky-accent tracking-wider">Expert Visalia Care</span>
                  </div>
                  <h4 className="font-heading font-black text-xl text-white">
                    Need Professional HVAC or Plumbing Assistance?
                  </h4>
                  <p className="text-xs text-slate-350 leading-relaxed max-w-xl">
                    Don't struggle with complex heating, cooling, or sewage issues alone. Balanced Comfort provides upfront rates, certified technician dispatching, and 100% satisfaction guarantees.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a 
                      href="tel:5593142471" 
                      className="bg-teal hover:bg-teal-700 text-white font-black text-xs py-3 px-5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md"
                    >
                      <Phone className="w-4 h-4 text-sky-accent" />
                      <span>Call (559) 314-2471</span>
                    </a>
                    <Link 
                      href="/contact" 
                      className="bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs py-3 px-5 rounded-xl flex items-center justify-center transition-all border border-slate-700"
                    >
                      <span>Book Online Request</span>
                    </Link>
                  </div>
                </div>
              </div>

            </article>

            {/* Right Column: Author Card & Sidebar Content */}
            <aside className="lg:col-span-4 space-y-6">
              
              {/* Author Overview */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center text-teal mx-auto font-heading font-black text-xl">
                  TY
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-navy">About The Author</h3>
                  <span className="text-[10px] font-black uppercase tracking-wider text-teal">Tou Yang | CEO</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Tou Yang leads Balanced Comfort with a commitment to providing transparent pricing, certified technical engineering, and top-tier family safety standards across Visalia and Central Valley.
                </p>
                <div className="flex justify-center space-x-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center space-x-1 text-slate-400 text-xs">
                    <ShieldCheck className="w-4 h-4 text-teal" />
                    <span>NATE Vetted Advisor</span>
                  </div>
                </div>
              </div>

              {/* Recent Articles list */}
              {recentPosts.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-black text-base text-navy pb-3 border-b border-slate-100">
                    Recent Articles
                  </h3>
                  <div className="space-y-4">
                    {recentPosts.map((rPost) => (
                      <Link 
                        key={rPost.slug}
                        href={`/blog/${rPost.slug}`}
                        className="group block space-y-1.5"
                      >
                        <span className="text-[10px] font-black uppercase text-teal">
                          {rPost.category}
                        </span>
                        <h4 className="font-heading font-black text-navy text-sm leading-snug group-hover:text-teal transition-colors line-clamp-2">
                          {rPost.title}
                        </h4>
                        <span className="text-[10px] text-slate-450 block">
                          {rPost.date}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

            </aside>

          </div>
        </div>
      </div>
    </>
  );
}
