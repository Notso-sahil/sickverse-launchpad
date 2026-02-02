import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import aboutHero from '@/assets/about-hero.jpg';

const ManifestoHero: React.FC = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.1]);
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const textY = useTransform(scrollY, [0, 400], [0, -50]);

  return (
    <section className="h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Image with Grainy Overlay */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ scale, opacity }}
      >
        <img 
          src={aboutHero}
          alt=""
          className="w-full h-full object-cover grayscale contrast-125"
        />
        {/* Grain overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      </motion.div>

      {/* Hero Text */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-6xl"
        style={{ y: textY }}
      >
        <motion.span 
          className="text-sick text-xs md:text-sm font-semibold uppercase tracking-[0.4em] mb-8 block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          The Manifesto
        </motion.span>
        
        <motion.h1 
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight leading-[0.85]"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          Sickverse
          <br />
          <span className="text-sick">Is A Movement</span>
        </motion.h1>

        <motion.p
          className="mt-8 text-muted-foreground text-lg md:text-xl max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Not a brand. Not a label. A state of being.
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-sick to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ManifestoHero;
