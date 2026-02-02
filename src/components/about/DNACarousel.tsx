import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, Flame, Target, Users } from 'lucide-react';
import { springs } from '@/lib/animations';

const pillars = [
  {
    id: 'innovation',
    icon: Zap,
    title: 'Innovation',
    tagline: 'Break the Mold',
    description: 'We don\'t iterate on what exists. We invent what should exist. Every collection is a prototype for the future.',
  },
  {
    id: 'rebellion',
    icon: Flame,
    title: 'Rebellion',
    tagline: 'Burn the Playbook',
    description: 'Against conformity. Against mediocrity. Against playing it safe. We exist to disrupt the ordinary.',
  },
  {
    id: 'precision',
    icon: Target,
    title: 'Precision',
    tagline: 'Surgical Excellence',
    description: 'Like a Swiss watch, every detail is intentional. From thread count to silhouette—nothing is accidental.',
  },
  {
    id: 'community',
    icon: Users,
    title: 'Community',
    tagline: 'The Verse',
    description: 'More than customers. A collective of creative rebels who understand that standing out is standing together.',
  },
];

const DNACarousel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <section ref={containerRef} className="py-32 overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sick text-sm font-semibold uppercase tracking-[0.3em] mb-4 block">
            The DNA
          </span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            What Runs In
            <br />
            <span className="text-muted-foreground">Our Veins</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Scrolling Carousel */}
      <motion.div 
        className="flex gap-8 pl-6"
        style={{ x }}
      >
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, ...springs.smooth }}
            className="flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw]"
          >
            <div className="h-full bg-card border border-border p-8 md:p-12 group hover:border-sick/50 transition-all duration-500 relative overflow-hidden">
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-sick/0 via-sick/0 to-sick/0 group-hover:from-sick/5 group-hover:via-transparent group-hover:to-sick/5 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <pillar.icon className="w-10 h-10 text-sick" strokeWidth={1.5} />
                  <span className="text-sick/30 text-sm font-mono">0{index + 1}</span>
                </div>
                
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 block">
                  {pillar.tagline}
                </span>
                
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6 group-hover:text-sick transition-colors">
                  {pillar.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  {pillar.description}
                </p>
              </div>
              
              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-24 h-24 overflow-hidden">
                <div className="absolute bottom-0 right-0 w-full h-full border-r-2 border-b-2 border-border group-hover:border-sick/30 transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Spacer for scroll */}
        <div className="flex-shrink-0 w-[20vw]" />
      </motion.div>
    </section>
  );
};

export default DNACarousel;
