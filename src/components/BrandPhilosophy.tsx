import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ValueCardProps {
  title: string;
  description: string;
  number: string;
  index: number;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, description, number, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ y, opacity }}
      className="group relative bg-card border border-border p-8 md:p-12 transition-all duration-500 hover:border-sick/50"
    >
      {/* Card number */}
      <span className="absolute top-4 right-4 text-6xl md:text-8xl font-black text-muted/20 select-none">
        {number}
      </span>
      
      {/* Content */}
      <div className="relative z-10">
        <h3 className="heading-card text-foreground mb-4 group-hover:text-sick transition-colors duration-300">
          <span className="quote-marks">{title}</span>
        </h3>
        <p className="text-body max-w-sm">
          {description}
        </p>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-sick transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

const brandValues = [
  {
    number: '01',
    title: 'Unapologetic',
    description: 'We don\'t follow trends. We set them. Every piece is a statement against the ordinary, crafted for those who refuse to blend in.',
  },
  {
    number: '02',
    title: 'Relentless',
    description: 'From concept to stitch, we obsess over every detail. Premium materials, flawless construction, uncompromising quality.',
  },
  {
    number: '03',
    title: 'Authentic',
    description: 'Born from the streets, elevated to art. Our designs speak to the culture, not about it. Real recognizes real.',
  },
];

const BrandPhilosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax effect for background text - moves slower
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.08, 0.08, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-background py-32 md:py-48 overflow-hidden"
      id="philosophy"
    >
      {/* Parallax Background Text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ y: backgroundY, opacity: backgroundOpacity }}
      >
        <span className="text-[20vw] md:text-[25vw] font-black tracking-tighter text-foreground leading-none">
          SICK
        </span>
      </motion.div>

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-20 md:mb-32"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-label text-sick mb-4 block">Our Philosophy</span>
          <h2 className="heading-section max-w-4xl">
            Not just clothing.<br />
            <span className="text-muted-foreground">A movement.</span>
          </h2>
        </motion.div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {brandValues.map((value, index) => (
            <ValueCard
              key={value.number}
              number={value.number}
              title={value.title}
              description={value.description}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          className="mt-20 md:mt-32 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xl md:text-2xl font-light text-muted-foreground max-w-2xl mx-auto">
            <span className="quote-marks">We exist to make you feel something. To remind you that you're not just another face in the crowd.</span>
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-sick to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent via-sick to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7 }}
      />
    </section>
  );
};

export default BrandPhilosophy;
