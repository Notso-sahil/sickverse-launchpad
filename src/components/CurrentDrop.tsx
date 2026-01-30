import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard, { Product } from './ProductCard';
import { cn } from '@/lib/utils';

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
    isNew: true,
  },
  {
    id: '2',
    name: 'Essential Tee',
    price: 79,
    category: 'tees',
    image: tee1,
    imageAlt: tee1Alt,
  },
  {
    id: '3',
    name: 'Icon Cap',
    price: 59,
    category: 'caps',
    image: cap1,
    imageAlt: cap1Alt,
    isNew: true,
  },
  {
    id: '4',
    name: 'Storm Hoodie',
    price: 199,
    category: 'hoodies',
    image: hoodie2,
    imageAlt: hoodie2Alt,
  },
  {
    id: '5',
    name: 'Core Tee',
    price: 69,
    category: 'tees',
    image: tee2,
    imageAlt: tee2Alt,
  },
  {
    id: '6',
    name: 'Shadow Hoodie',
    price: 219,
    category: 'hoodies',
    image: hoodie1,
    imageAlt: hoodie1Alt,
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

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="bg-background py-24 md:py-32" id="drop">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-label text-sick mb-4 block">Season 01</span>
          <h2 className="heading-section">Current Drop</h2>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          className="flex flex-wrap gap-2 md:gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                'relative px-6 py-3 text-sm font-semibold uppercase tracking-widest transition-all duration-300',
                activeCategory === cat.value
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              data-cursor-hover
            >
              {/* Active background */}
              {activeCategory === cat.value && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-sick"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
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
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-sick transition-colors group"
            data-cursor-hover
          >
            View Full Collection
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrentDrop;
