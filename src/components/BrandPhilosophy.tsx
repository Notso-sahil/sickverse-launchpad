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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group p-6 md:p-8 border border-border rounded-lg hover:border-sick/30 transition-colors"
    >
      <span className="text-label text-sick mb-4 block">{number}</span>
      <h3 className="heading-card text-foreground mb-3">{title}</h3>
      <p className="text-body text-sm">{description}</p>
    </motion.div>
  );
};

const brandValues = [
  {
    number: '01',
    title: 'Unapologetic',
    description: 'We don\'t follow trends. Every piece is crafted for those who refuse to blend in.',
  },
  {
    number: '02',
    title: 'Quality First',
    description: 'Premium materials, flawless construction. We obsess over every detail.',
  },
  {
    number: '03',
    title: 'Authentic',
    description: 'Born from the streets, elevated to art. Real recognizes real.',
  },
];

const BrandPhilosophy: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-background" id="philosophy">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16 md:mb-20 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="text-label text-sick mb-4 block">Our Philosophy</span>
          <h2 className="heading-section">
            Not just clothing.
            <span className="text-muted-foreground block mt-1">A movement.</span>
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
      </div>
    </section>
  );
};

export default BrandPhilosophy;
