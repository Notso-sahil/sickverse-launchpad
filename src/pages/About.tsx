import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import { staggerContainer, staggerItem } from '@/lib/animations';

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);

  const values = [
    {
      number: '01',
      title: 'Authenticity',
      description: 'We don\'t follow trends. We set them. Every piece is designed to make a statement, not blend in.',
    },
    {
      number: '02',
      title: 'Quality',
      description: 'Premium materials, meticulous craftsmanship. We obsess over every stitch, every print, every detail.',
    },
    {
      number: '03',
      title: 'Community',
      description: 'SICKVERSE is more than a brand. It\'s a movement of individuals who refuse to be ordinary.',
    },
    {
      number: '04',
      title: 'Rebellion',
      description: 'Against conformity. Against mediocrity. Against playing it safe. We embrace the bold.',
    },
  ];

  return (
    <>
      <CustomCursor />
      <Navigation />
      
      <main className="bg-background overflow-hidden">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center relative pt-20">
          <motion.div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
            style={{ opacity }}
          >
            <motion.span 
              className="text-[20vw] font-black uppercase text-foreground/[0.02] select-none whitespace-nowrap"
              style={{ y: y1 }}
            >
              SICKVERSE
            </motion.span>
          </motion.div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-sick text-sm font-semibold uppercase tracking-[0.3em] mb-6 block">
                The Manifesto
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.9]">
                Born From
                <br />
                <span className="text-sick">Rebellion</span>
              </h1>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div 
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-px h-16 bg-gradient-to-b from-sick to-transparent"
            />
          </motion.div>
        </section>

        {/* Story Section */}
        <section className="py-32 relative">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-sick text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">
                  Our Story
                </span>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
                  We Didn't Start
                  <br />
                  <span className="text-muted-foreground">To Fit In</span>
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    SICKVERSE was born in the underground. Not in a boardroom. Not in a focus group. 
                    In the streets, where style is survival and authenticity is everything.
                  </p>
                  <p>
                    We saw a void—a space filled with fast fashion and empty aesthetics. 
                    Brands that promised individuality but delivered conformity. 
                    We decided to burn that playbook.
                  </p>
                  <p className="text-foreground font-semibold">
                    SICKVERSE is for the ones who don't apologize for standing out. 
                    For those who understand that being "too much" is exactly right.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="relative"
                style={{ y: y2 }}
              >
                <div className="aspect-[4/5] bg-card border border-border relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-sick/20 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[15vw] lg:text-[8vw] font-black uppercase text-foreground/5">
                      SICK
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 bg-card border-y border-border">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="text-sick text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">
                What We Stand For
              </span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                Our Values
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-px bg-border"
            >
              {values.map((value) => (
                <motion.div
                  key={value.number}
                  variants={staggerItem}
                  className="bg-card p-8 md:p-12 group hover:bg-sick/5 transition-colors"
                >
                  <span className="text-sick text-sm font-mono mb-4 block">
                    {value.number}
                  </span>
                  <h3 className="text-2xl font-bold uppercase tracking-wider mb-4 group-hover:text-sick transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[30vw] font-black uppercase text-foreground/[0.02] select-none">
              SICK
            </span>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight mb-8">
                "We're not here to make you
                <span className="text-sick"> comfortable</span>. 
                We're here to make you
                <span className="text-sick"> unforgettable</span>."
              </h2>
              <p className="text-muted-foreground text-lg">
                — The SICKVERSE Manifesto
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 border-t border-border">
          <div className="container mx-auto px-6 text-center">
            <Link 
              to="/#drop"
              className="inline-flex items-center gap-4 group"
            >
              <motion.span 
                className="text-lg font-bold uppercase tracking-wider group-hover:text-sick transition-colors"
                whileHover={{ x: -10 }}
              >
                Explore the Drop
              </motion.span>
              <motion.div
                className="w-12 h-12 border border-border group-hover:border-sick group-hover:bg-sick transition-colors flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
              >
                <ArrowLeft className="w-5 h-5 rotate-180 group-hover:text-primary-foreground transition-colors" />
              </motion.div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
