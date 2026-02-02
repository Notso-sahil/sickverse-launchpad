import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface SectionProps {
  tagline: string;
  headline: string;
  body: string;
  align?: 'left' | 'right';
}

const PhilosophyBlock: React.FC<SectionProps & { index: number }> = ({ 
  tagline, 
  headline, 
  body, 
  align = 'left',
  index 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
  const x = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    [align === 'left' ? -80 : 80, 0, 0]
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className={`max-w-3xl ${align === 'right' ? 'ml-auto text-right' : ''}`}
    >
      <span className="text-sick text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-4 block">
        {tagline}
      </span>
      
      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.9] mb-8">
        {headline}
      </h2>
      
      <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl">
        {body}
      </p>
    </motion.div>
  );
};

const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Background color shift from pure black to charcoal
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['hsl(0, 0%, 4%)', 'hsl(0, 0%, 7%)', 'hsl(0, 0%, 4%)']
  );

  const sections: SectionProps[] = [
    {
      tagline: 'The Why',
      headline: 'Standard Is The Sickness.',
      body: 'Sickverse was born from the rejection of the mundane. We don\'t follow trends; we create the fever. To "Be Sick" is to be unapologetically unique, dangerously creative, and surgically precise in style.',
      align: 'left',
    },
    {
      tagline: 'The Quality',
      headline: 'Engineered For The Verse.',
      body: 'Like a precision machine, every stitch is intentional. Our fabrics are sourced for durability, and our fits are designed for the modern rebel. We don\'t just make clothes; we build armor for the creative soul.',
      align: 'right',
    },
  ];

  return (
    <motion.section 
      ref={sectionRef}
      className="py-32 md:py-48 relative"
      style={{ backgroundColor }}
    >
      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container mx-auto px-6">
        <div className="space-y-40 md:space-y-64">
          {sections.map((section, index) => (
            <PhilosophyBlock key={section.headline} {...section} index={index} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default PhilosophySection;
