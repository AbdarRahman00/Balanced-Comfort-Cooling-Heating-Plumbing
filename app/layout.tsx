import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import ExitIntentModal from "@/components/ui/ExitIntentModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Balanced Comfort Cooling, Heating & Plumbing | Visalia, CA",
    template: "%s | Balanced Comfort"
  },
  description: "Balanced Comfort offers premium HVAC & plumbing services in Visalia & the Central Valley. Same-day service, financing, 4.9-star rated comfort solutions. Call (559) 314-2471.",
  metadataBase: new URL("https://balancedcomfort.com"),
  keywords: ["HVAC Visalia", "AC Repair Visalia", "Plumber Visalia", "Heating Repair Visalia", "Emergency Plumber Visalia", "AC Installation Central Valley"],
  openGraph: {
    title: "Balanced Comfort Cooling, Heating & Plumbing | Visalia, CA",
    description: "Premium heating, cooling, and plumbing services in Visalia & the Central Valley.",
    url: "https://balancedcomfort.com",
    siteName: "Balanced Comfort",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-warm-white text-navy">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <ExitIntentModal />
      </body>
    </html>
  );
}


