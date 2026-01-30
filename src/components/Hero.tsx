import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import TextReveal from './TextReveal';
import MagneticButton from './MagneticButton';
import heroImage from '@/assets/hero-image.jpg';

const Hero: React.FC = () => {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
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

      {/* Top label */}
      <motion.div
        className="absolute top-8 left-8 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <span className="text-label">Est. 2024</span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        {/* Brand name */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="text-label text-sick">Sickverse</span>
        </motion.div>

        {/* Main headline with text reveal */}
        <div className="relative">
          <TextReveal
            text="BE SICK"
            className="heading-hero text-center justify-center"
            delay={0.4}
            duration={1.2}
            staggerChildren={0.15}
          />
          
          {/* Decorative line under text */}
          <motion.div
            className="absolute -bottom-4 left-1/2 h-1 bg-sick origin-left"
            initial={{ scaleX: 0, x: '-50%' }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '120px' }}
          />
        </div>

        {/* Subtitle */}
        <motion.p
          className="mt-12 max-w-md text-center text-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <span className="quote-marks">Premium streetwear for those who dare to stand out</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <MagneticButton variant="primary" size="xl" onClick={scrollToContent}>
            Explore Drop
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-label mb-2 text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>

      {/* Side branding */}
      <motion.div
        className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-label tracking-[0.4em] text-muted-foreground">Season 01</span>
      </motion.div>
    </section>
  );
};

export default Hero;
