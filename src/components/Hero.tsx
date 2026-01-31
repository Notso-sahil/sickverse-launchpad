import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import TextReveal from './TextReveal';
import MagneticButton from './MagneticButton';
import { useIsMobile } from '@/hooks/use-mobile';
import { transitions, springs } from '@/lib/animations';
import heroImage from '@/assets/hero-image.jpg';

const Hero: React.FC = () => {
  const isMobile = useIsMobile();
  
  const scrollToContent = () => {
    const dropSection = document.getElementById('drop');
    if (dropSection) {
      dropSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background safe-top">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        {/* Vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_100%)] opacity-60" />
      </motion.div>

      {/* Top label - Responsive positioning */}
      <motion.div
        className="absolute top-20 sm:top-8 left-4 sm:left-8 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, ...transitions.default }}
      >
        <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground">
          Est. 2024
        </span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24 sm:py-0">
        {/* Brand name */}
        <motion.div
          className="mb-3 sm:mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, ...transitions.default }}
        >
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-sick">
            Sickverse
          </span>
        </motion.div>

        {/* Main headline with text reveal */}
        <div className="relative">
          <TextReveal
            text="BE SICK"
            className="text-6xl sm:text-7xl md:text-9xl lg:text-[12rem] font-black tracking-tighter leading-none uppercase text-center justify-center"
            delay={0.4}
            duration={1.2}
            staggerChildren={0.15}
          />
          
          {/* Decorative line under text */}
          <motion.div
            className="absolute -bottom-2 sm:-bottom-4 left-1/2 h-0.5 sm:h-1 bg-sick origin-center"
            initial={{ scaleX: 0, x: '-50%' }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, ...transitions.reveal }}
            style={{ width: isMobile ? '80px' : '120px' }}
          />
        </div>

        {/* Subtitle */}
        <motion.p
          className="mt-8 sm:mt-12 max-w-xs sm:max-w-md text-center text-sm sm:text-base md:text-lg font-light leading-relaxed text-muted-foreground px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, ...transitions.default }}
        >
          <span className="quote-marks">Premium streetwear for those who dare to stand out</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="mt-8 sm:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, ...transitions.default }}
        >
          {isMobile ? (
            <button
              onClick={scrollToContent}
              className="px-8 py-4 bg-sick text-primary-foreground font-semibold uppercase tracking-[0.15em] text-sm touch-manipulation active:scale-98 transition-transform"
            >
              Explore Drop
            </button>
          ) : (
            <MagneticButton variant="primary" size="xl" onClick={scrollToContent}>
              Explore Drop
            </MagneticButton>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, ...transitions.default }}
      >
        <span className="text-xs font-medium tracking-[0.2em] uppercase mb-2 text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>

      {/* Side branding - Hidden on mobile */}
      <motion.div
        className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, ...transitions.default }}
      >
        <span className="text-xs font-medium tracking-[0.4em] uppercase text-muted-foreground">
          Season 01
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
