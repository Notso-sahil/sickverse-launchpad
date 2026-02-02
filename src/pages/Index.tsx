import React from 'react';
import Hero from '@/components/Hero';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import BrandPhilosophy from '@/components/BrandPhilosophy';
import CurrentDrop from '@/components/CurrentDrop';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <>
      <SEO />
      <CustomCursor />
      <Navigation />
      <SmoothScroll>
        <main>
          <Hero />
          <BrandPhilosophy />
          <CurrentDrop />
          
          {/* Newsletter CTA */}
          <section id="contact" className="py-24 md:py-32 bg-background border-t border-border">
            <div className="container mx-auto px-6 text-center">
              <p className="text-label text-sick mb-4">More Coming Soon</p>
              <h2 className="heading-section mb-6">Stay Sick</h2>
              <p className="text-body max-w-md mx-auto">
                Join the movement. New drops, exclusive access, first dibs.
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
