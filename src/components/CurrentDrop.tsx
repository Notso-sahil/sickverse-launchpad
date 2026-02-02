import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import ProductCard, { Product } from './ProductCard';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { springs, transitions, slideUpVariants } from '@/lib/animations';

// Product images imports
import hoodie1 from '@/assets/products/hoodie-1.jpg';
import hoodie1Alt from '@/assets/products/hoodie-1-alt.jpg';
import hoodie2 from '@/assets/products/hoodie-2.jpg';
import hoodie2Alt from '@/assets/products/hoodie-2-alt.jpg';
import tee1 from '@/assets/products/tee-1.jpg';
import tee1Alt from '@/assets/products/tee-1-alt.jpg';
import tee2 from '@/assets/products/tee-2.jpg';
import tee2Alt from '@/assets/products/tee-2-alt.jpg';
import cap1 from '@/assets/products/cap-1.jpg';
import cap1Alt from '@/assets/products/cap-1-alt.jpg';

const products: Product[] = [
  {
    id: '1',
    name: 'Void Hoodie',
    price: 189,
    category: 'hoodies',
    image: hoodie1,
    imageAlt: hoodie1Alt,
    altText: 'Sickverse Void Hoodie in black with embroidered logo, oversized streetwear fit',
    isNew: true,
  },
  {
    id: '2',
    name: 'Essential Tee',
    price: 79,
    category: 'tees',
    image: tee1,
    imageAlt: tee1Alt,
    altText: 'Sickverse Essential Tee premium cotton t-shirt with minimalist design',
  },
  {
    id: '3',
    name: 'Icon Cap',
    price: 59,
    category: 'caps',
    image: cap1,
    imageAlt: cap1Alt,
    altText: 'Sickverse Icon Cap structured snapback with embroidered sick logo',
    isNew: true,
  },
  {
    id: '4',
    name: 'Storm Hoodie',
    price: 199,
    category: 'hoodies',
    image: hoodie2,
    imageAlt: hoodie2Alt,
    altText: 'Sickverse Storm Hoodie heavyweight cotton with storm graphic print',
  },
  {
    id: '5',
    name: 'Core Tee',
    price: 69,
    category: 'tees',
    image: tee2,
    imageAlt: tee2Alt,
    altText: 'Sickverse Core Tee relaxed fit essential streetwear t-shirt',
  },
  {
    id: '6',
    name: 'Shadow Hoodie',
    price: 219,
    category: 'hoodies',
    image: hoodie1,
    imageAlt: hoodie1Alt,
    altText: 'Sickverse Shadow Hoodie limited edition premium streetwear hoodie',
    isSoldOut: true,
  },
];

type Category = 'all' | 'caps' | 'tees' | 'hoodies';

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Caps', value: 'caps' },
  { label: 'Tees', value: 'tees' },
  { label: 'Hoodies', value: 'hoodies' },
];

const CurrentDrop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section 
      ref={sectionRef}
      className="bg-background py-16 sm:py-24 md:py-32" 
      id="drop"
    >
      <motion.div 
        className="container mx-auto px-4 sm:px-6"
        style={{ opacity }}
      >
        {/* Section Header */}
        <motion.div
          className="mb-8 sm:mb-12 md:mb-16"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-sick mb-3 sm:mb-4 block">
            Season 01
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight">
            Current Drop
          </h2>
        </motion.div>

        {/* Filter Bar - Scrollable on mobile */}
        <motion.div
          className="mb-8 sm:mb-12 -mx-4 sm:mx-0 px-4 sm:px-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={transitions.default}
        >
          <div className="flex gap-2 sm:gap-4 overflow-x-auto scrollbar-hide pb-2 sm:pb-0 sm:flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  'relative px-5 sm:px-6 py-3 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-300 whitespace-nowrap touch-manipulation',
                  'min-h-[48px] sm:min-h-0', // Large touch target on mobile
                  activeCategory === cat.value
                    ? 'text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground active:text-foreground'
                )}
                data-cursor-hover
              >
                {/* Active background */}
                {activeCategory === cat.value && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-sick"
                    transition={springs.bouncy}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid - Adaptive columns */}
        <motion.div 
          className={cn(
            "grid gap-4 sm:gap-5 md:gap-6",
            isMobile 
              ? "grid-cols-1 xs:grid-cols-2" 
              : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          )}
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, ...transitions.default }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-sick transition-colors group py-3 px-4 -m-3 touch-manipulation"
            data-cursor-hover
          >
            View Full Collection
            <motion.span 
              className="inline-block"
              whileHover={{ x: 4 }}
              transition={springs.snappy}
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CurrentDrop;
