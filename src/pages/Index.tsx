import React from 'react';
import Hero from '@/components/Hero';
import Navigation from '@/components/Navigation';
import SmoothScroll from '@/components/SmoothScroll';
import BrandPhilosophy from '@/components/BrandPhilosophy';
import CurrentDrop from '@/components/CurrentDrop';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <>
      <SEO />
      <Navigation />
      <SmoothScroll>
        <main>
          <Hero />
          <BrandPhilosophy />
          <CurrentDrop />
          
          {/* Newsletter CTA */}
          <section id="contact" className="relative py-24 md:py-32 bg-background border-t border-border overflow-hidden">
            {/* Background element */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
              <span className="text-[15vw] font-black text-foreground/[0.02] tracking-tighter">
                JOIN
              </span>
            </div>
            
            <div className="container mx-auto px-6 text-center relative z-10">
              <span className="text-label text-sick mb-4 block">More Coming Soon</span>
              <h2 className="heading-section mb-6">Stay Sick</h2>
              <p className="text-body max-w-md mx-auto">
                <span className="quote-marks">Join the movement. New drops, exclusive access, first dibs.</span>
              </p>
            </div>
          </section>
        </main>
        
        <Footer />
      </SmoothScroll>
    </>
  );
};

export default Index;
