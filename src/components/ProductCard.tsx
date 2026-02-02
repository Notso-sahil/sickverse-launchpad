import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useCart } from '@/contexts/CartContext';
import MobileProductCarousel from './MobileProductCarousel';
import { productCardVariants, buttonSlideVariants, transitions } from '@/lib/animations';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'caps' | 'tees' | 'hoodies';
  image: string;
  imageAlt: string;
  altText?: string;
  isNew?: boolean;
  isSoldOut?: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const isMobile = useIsMobile();
  const { addItem, isLoading } = useCart();

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.isSoldOut) return;
    
    setIsAdding(true);
    await addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: 'M', // Default size for quick add
      image: product.image,
    });
    setIsAdding(false);
  };
  // Mobile: Use swipeable carousel
  if (isMobile) {
    return (
      <motion.div
        layout
        variants={productCardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="group relative"
      >
        {/* Swipeable Image Carousel */}
        <Link to={`/product/${product.id}`} className="block">
          <MobileProductCarousel 
            images={[product.image, product.imageAlt]} 
            productName={product.name}
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
            {product.isNew && (
              <span className="text-xs font-semibold uppercase tracking-wider bg-sick text-primary-foreground px-3 py-1.5">
                New
              </span>
            )}
            {product.isSoldOut && (
              <span className="text-xs font-semibold uppercase tracking-wider bg-muted text-muted-foreground px-3 py-1.5">
                Sold Out
              </span>
            )}
          </div>
        </Link>

        {/* Quick Add Button - Always visible on mobile */}
        {!product.isSoldOut && (
          <motion.button
            onClick={handleQuickAdd}
            disabled={isAdding}
            className={cn(
              "mt-3 w-full bg-card border border-border py-4 flex items-center justify-center gap-2 font-semibold uppercase tracking-wider text-sm transition-colors touch-manipulation",
              isAdding ? "opacity-70" : "active:bg-sick active:text-primary-foreground"
            )}
            whileTap={{ scale: 0.98 }}
          >
            {isAdding ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
            {isAdding ? 'Adding...' : 'Quick Add'}
          </motion.button>
        )}

        {/* Product Info */}
        <div className="mt-4 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold uppercase tracking-tight text-foreground text-sm leading-tight">
              {product.name}
            </h3>
            <span className="text-xs font-medium text-muted-foreground uppercase shrink-0">
              {product.category}
            </span>
          </div>
          <p className={cn(
            "text-base font-bold",
            product.isSoldOut ? "text-muted-foreground line-through" : "text-foreground"
          )}>
            ${product.price}
          </p>
        </div>
      </motion.div>
    );
  }

  // Desktop: Original hover behavior
  return (
    <motion.div
      layout
      variants={productCardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link 
        to={`/product/${product.id}`} 
        className="block relative aspect-[3/4] overflow-hidden bg-card" 
        data-cursor-hover
      >
        {/* Primary Image */}
        <motion.img
          src={product.image}
          alt={product.altText || `${product.name} - Sickverse premium streetwear`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          animate={{ 
            opacity: isHovered ? 0 : 1,
            scale: isHovered ? 1.05 : 1 
          }}
          transition={transitions.default}
        />
        
        {/* Secondary (Hover) Image */}
        <motion.img
          src={product.imageAlt}
          alt={`${product.name} lifestyle view - Sickverse streetwear`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 1.05
          }}
          transition={transitions.default}
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.isNew && (
            <span className="text-xs font-semibold uppercase tracking-wider bg-sick text-primary-foreground px-3 py-1">
              New
            </span>
          )}
          {product.isSoldOut && (
            <span className="text-xs font-semibold uppercase tracking-wider bg-muted text-muted-foreground px-3 py-1">
              Sold Out
            </span>
          )}
        </div>

        {/* Quick Add Button - Slides up on hover */}
        <AnimatePresence>
          {isHovered && !product.isSoldOut && (
            <motion.button
              variants={buttonSlideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={handleQuickAdd}
              disabled={isAdding}
              className="absolute bottom-0 left-0 right-0 bg-sick text-primary-foreground py-4 flex items-center justify-center gap-2 font-semibold uppercase tracking-wider text-sm hover:bg-sick-glow transition-colors"
              data-cursor-hover
            >
              {isAdding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
              {isAdding ? 'Adding...' : 'Quick Add'}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Overlay gradient on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={transitions.fast}
        />
      </Link>

      {/* Product Info */}
      <div className="mt-4 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold uppercase tracking-tight text-foreground group-hover:text-sick transition-colors">
            {product.name}
          </h3>
          <span className="text-sm font-medium text-muted-foreground uppercase">
            {product.category}
          </span>
        </div>
        <p className={cn(
          "text-lg font-bold",
          product.isSoldOut ? "text-muted-foreground line-through" : "text-foreground"
        )}>
          ${product.price}
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
