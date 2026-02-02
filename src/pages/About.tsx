import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import ManifestoHero from '@/components/about/ManifestoHero';
import PhilosophySection from '@/components/about/PhilosophySection';
import DNACarousel from '@/components/about/DNACarousel';
import ManifestoQuote from '@/components/about/ManifestoQuote';
import JoinCTA from '@/components/about/JoinCTA';
import SEO from '@/components/SEO';

const About: React.FC = () => {
  return (
    <>
      <SEO 
        title="About | The Manifesto"
        description="Sickverse was born from the rejection of the mundane. We don't follow trends; we create the fever. To 'Be Sick' is to be unapologetically unique."
      />
      <CustomCursor />
      <Navigation />
      
      <main className="bg-background overflow-hidden">
        {/* Hero: "SICKVERSE IS A MOVEMENT" */}
        <ManifestoHero />
        
        {/* Philosophy Sections with scroll-bound animations */}
        <PhilosophySection />
        
        {/* The Manifesto Quote */}
        <ManifestoQuote />
        
        {/* The DNA Carousel */}
        <DNACarousel />
        
        {/* Join The Verse CTA */}
        <JoinCTA />
      </main>

      <Footer />
    </>
  );
};

export default About;
