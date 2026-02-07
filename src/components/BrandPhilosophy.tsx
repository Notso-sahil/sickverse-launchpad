import React from 'react';
import { motion } from 'framer-motion';

interface ValueCardProps {
  title: string;
  description: string;
  number: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, description, number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative p-8 border border-border bg-card hover:border-sick/50 transition-colors"
    >
      {/* Big number background */}
      <span className="absolute top-4 right-4 text-7xl font-black text-foreground/[0.05] select-none">
        {number}
      </span>
      
      <div className="relative">
        <span className="text-label text-sick mb-4 block">{number}</span>
        <h3 className="heading-card text-foreground mb-3 group-hover:text-sick transition-colors">
          {title}
        </h3>
        <p className="text-body text-sm leading-relaxed">{description}</p>
      </div>
      
      {/* Hover line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-sick transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

const brandValues = [
  {
    number: '01',
    title: 'Unapologetic',
    description: 'We don\'t follow trends. We set them. Every piece is a statement against the ordinary.',
  },
  {
    number: '02',
    title: 'Relentless',
    description: 'From concept to stitch, we obsess over every detail. Premium materials, flawless construction.',
  },
  {
    number: '03',
    title: 'Authentic',
    description: 'Born from the streets, elevated to art. Our designs speak to the culture, not about it.',
  },
];

const BrandPhilosophy: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden" id="philosophy">
      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-black text-foreground/[0.03] tracking-tighter">
          SICK
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-label text-sick mb-4 block">Our Philosophy</span>
          <h2 className="heading-section max-w-3xl">
            Not just clothing.
            <span className="text-muted-foreground block">A movement.</span>
          </h2>
        </motion.div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {brandValues.map((value) => (
            <ValueCard
              key={value.number}
              number={value.number}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-xl md:text-2xl font-medium text-muted-foreground max-w-2xl mx-auto">
            <span className="quote-marks">We exist to make you feel something. To remind you that you're not just another face in the crowd.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandPhilosophy;
