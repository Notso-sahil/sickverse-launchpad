import React from 'react';
import Hero from '@/components/Hero';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import BrandPhilosophy from '@/components/BrandPhilosophy';

const Index = () => {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <SmoothScroll>
        <main>
          <Hero />
          <BrandPhilosophy />
          
          {/* Spacer section for scroll testing */}
          <section className="h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <p className="text-label text-sick mb-4">Coming Next</p>
              <h2 className="heading-section">Season Drop</h2>
              <p className="text-body mt-6 max-w-md mx-auto">
                The collection continues below. More premium pieces incoming.
              </p>
            </div>
          </section>
        </main>
      </SmoothScroll>
    </>
  );
};

export default Index;
