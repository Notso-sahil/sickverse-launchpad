import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [showArrows, setShowArrows] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  
  // Mobile swipe handling
  const x = useMotionValue(0);
  const containerWidth = containerRef.current?.offsetWidth || 400;

  const goToSlide = useCallback((index: number) => {
    const newIndex = Math.max(0, Math.min(index, images.length - 1));
    setCurrentIndex(newIndex);
    if (isMobile) {
      animate(x, -newIndex * containerWidth, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [images.length, isMobile, x, containerWidth]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'Escape') setIsZoomed(false);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Mobile drag handling
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = containerWidth * 0.2;
    const velocity = info.velocity.x;
    const offset = info.offset.x;
    
    let newIndex = currentIndex;
    
    if (offset < -threshold || velocity < -500) {
      newIndex = Math.min(currentIndex + 1, images.length - 1);
    } else if (offset > threshold || velocity > 500) {
      newIndex = Math.max(currentIndex - 1, 0);
    }
    
    goToSlide(newIndex);
  };

  // Zoom functionality
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setZoomPosition({ x, y });
  };

  const handleZoomToggle = () => {
    if (!isMobile) {
      setIsZoomed(!isZoomed);
    }
  };

  return (
    <div className="space-y-4" ref={containerRef}>
      {/* Main Image Container */}
      <div
        className="relative aspect-[3/4] overflow-hidden bg-card group"
        onMouseEnter={() => setShowArrows(true)}
        onMouseLeave={() => {
          setShowArrows(false);
          setIsZoomed(false);
        }}
      >
        {/* Mobile Swipe Gallery */}
        {isMobile ? (
          <div className="w-full h-full overflow-hidden touch-pan-y">
            <motion.div
              className="flex h-full"
              style={{ x }}
              drag="x"
              dragConstraints={{
                left: -containerWidth * (images.length - 1),
                right: 0,
              }}
              dragElastic={0.1}
              onDragEnd={handleDragEnd}
            >
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  className="min-w-full h-full flex-shrink-0"
                >
                  <img
                    src={image}
                    alt={`${productName} view ${index + 1}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover select-none"
                    draggable={false}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ) : (
          /* Desktop Gallery with Zoom */
          <div
            className={cn(
              "w-full h-full relative cursor-zoom-in",
              isZoomed && "cursor-zoom-out"
            )}
            onClick={handleZoomToggle}
            onMouseMove={handleMouseMove}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                <img
                  src={images[currentIndex]}
                  alt={`${productName} view ${currentIndex + 1}`}
                  loading={currentIndex === 0 ? 'eager' : 'lazy'}
                  className={cn(
                    "w-full h-full object-cover transition-transform duration-300",
                    isZoomed && "scale-[2.5]"
                  )}
                  style={isZoomed ? {
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                  } : undefined}
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {/* Zoom indicator */}
            <motion.div
              className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: showArrows && !isZoomed ? 1 : 0, y: showArrows && !isZoomed ? 0 : 10 }}
              transition={{ duration: 0.2 }}
            >
              <ZoomIn className="w-4 h-4" />
              Click to zoom
            </motion.div>
          </div>
        )}

        {/* Arrow Navigation - Desktop only */}
        {!isMobile && images.length > 1 && (
          <>
            <motion.button
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12",
                "bg-background/90 backdrop-blur-sm rounded-full",
                "flex items-center justify-center",
                "border border-border hover:border-sick hover:bg-sick/10",
                "transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              )}
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              disabled={currentIndex === 0}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: showArrows ? 1 : 0, 
                x: showArrows ? 0 : -20 
              }}
              transition={{ duration: 0.2 }}
              data-cursor-hover
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            
            <motion.button
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12",
                "bg-background/90 backdrop-blur-sm rounded-full",
                "flex items-center justify-center",
                "border border-border hover:border-sick hover:bg-sick/10",
                "transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              )}
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              disabled={currentIndex === images.length - 1}
              initial={{ opacity: 0, x: 20 }}
              animate={{ 
                opacity: showArrows ? 1 : 0, 
                x: showArrows ? 0 : 20 
              }}
              transition={{ duration: 0.2 }}
              data-cursor-hover
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </>
        )}

        {/* Slide Counter */}
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wider">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "relative flex-shrink-0 w-20 h-24 overflow-hidden",
              "border-2 transition-all duration-200",
              index === currentIndex 
                ? "border-sick" 
                : "border-transparent hover:border-border"
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
          >
            <img
              src={image}
              alt={`${productName} thumbnail ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            
            {/* Active indicator glow */}
            {index === currentIndex && (
              <motion.div
                className="absolute inset-0 border-2 border-sick"
                layoutId="thumbnail-highlight"
                style={{
                  boxShadow: '0 0 15px hsl(var(--accent-sick) / 0.5)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Mobile Progress Dots */}
      {isMobile && (
        <div className="flex justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === currentIndex 
                  ? "bg-sick w-8" 
                  : "bg-muted w-2"
              )}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
