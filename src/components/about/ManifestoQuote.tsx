import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ManifestoQuote: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.3, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.4, 0.6, 0.75], [0, 1, 1, 0.8]);

  return (
    <section className="py-32 md:py-48 relative overflow-hidden">
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <motion.span 
          className="text-[35vw] font-black uppercase text-foreground/[0.015] select-none whitespace-nowrap"
          style={{ scale }}
        >
          SICK
        </motion.span>
      </div>

      <motion.div 
        className="container mx-auto px-6 relative z-10"
        style={{ opacity }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.1]">
              "We're not here to make you
              <span className="text-sick"> comfortable</span>. 
              <br className="hidden md:block" />
              We're here to make you
              <span className="text-sick"> unforgettable</span>."
            </p>
            
            <footer className="mt-12">
              <div className="inline-flex items-center gap-4">
                <div className="w-12 h-px bg-sick" />
                <span className="text-muted-foreground text-sm uppercase tracking-[0.2em]">
                  The Sickverse Manifesto
                </span>
                <div className="w-12 h-px bg-sick" />
              </div>
            </footer>
          </motion.blockquote>
        </div>
      </motion.div>
    </section>
  );
};

export default ManifestoQuote;
