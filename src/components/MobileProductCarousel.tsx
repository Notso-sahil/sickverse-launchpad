import React, { useState, useRef } from 'react';
import { motion, PanInfo, useMotionValue, useTransform, animate } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MobileProductCarouselProps {
  images: string[];
  productName: string;
}

const MobileProductCarousel: React.FC<MobileProductCarouselProps> = ({ 
  images, 
  productName 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const containerWidth = containerRef.current?.offsetWidth || 300;
  
  // Progress indicator animation
  const progressWidth = useTransform(
    x,
    [-containerWidth * (images.length - 1), 0],
    ['100%', `${100 / images.length}%`]
  );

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
    
    setCurrentIndex(newIndex);
    animate(x, -newIndex * containerWidth, {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    });
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    animate(x, -index * containerWidth, {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    });
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Carousel container */}
      <div className="overflow-hidden aspect-[3/4] bg-card touch-pan-y">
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
              className="min-w-full h-full"
              style={{ width: containerWidth }}
            >
              <img
                src={image}
                alt={`${productName} view ${index + 1} - Sickverse premium streetwear`}
                loading="lazy"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-border/30">
        <motion.div
          className="h-full bg-sick"
          style={{ 
            width: progressWidth,
            x: useTransform(x, (v) => -v / images.length),
          }}
        />
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === currentIndex 
                ? "bg-sick w-6" 
                : "bg-foreground/30"
            )}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Swipe hint (only shows briefly on first load) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <motion.div
          className="px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full text-xs text-muted-foreground"
          initial={{ x: 0 }}
          animate={{ x: [0, -10, 10, 0] }}
          transition={{ 
            delay: 0.5, 
            duration: 1, 
            repeat: 1,
            ease: 'easeInOut' 
          }}
        >
          Swipe to explore
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MobileProductCarousel;
