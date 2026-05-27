"use client";

import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import LivePreviewSection from "@/components/landing/LivePreviewSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col font-sans selection:bg-violet-600 selection:text-white overflow-x-hidden">
      {/* Premium Glassmorphism Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* Cinematic Hero */}
        <HeroSection />

        {/* Bento Grid Feature Layout */}
        <FeaturesSection />

        {/* Live Interactive Preview Simulation */}
        <LivePreviewSection />

        {/* Testimonials Infinite Carousel */}
        <TestimonialsSection />

        {/* Pricing Matrix */}
        <PricingSection />

        {/* Accordion FAQ Area */}
        <FAQSection />

        {/* Final CTA Subscription banner */}
        <CTASection />

      </main>

      {/* Product Footer */}
      <Footer />
    </div>
  );
}
