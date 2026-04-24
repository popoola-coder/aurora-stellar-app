import React, { Suspense } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import SocialProofBar from '../components/SocialProofBar';
import FeaturesBentoGrid from '../components/FeaturesBentoGrid';
import HowItWorksSteps from '../components/HowItWorksSteps';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import PricingSection from '../components/PricingSection';
import Footer from '../components/Footer';
import CTABanner from '../components/CTABanner';

function Home() {
  return (
    <div className="min-h-screen w-full bg-white font-nunito overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <SocialProofBar />
        </div>
        <FeaturesBentoGrid />
        <HowItWorksSteps />
        <TestimonialsCarousel />
        <PricingSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
