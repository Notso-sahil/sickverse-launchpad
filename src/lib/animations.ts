import { Variants, Transition } from 'framer-motion';

// ============================================
// SPRING CONFIGURATIONS
// ============================================

export const springs = {
  // Snappy, responsive spring - great for buttons, toggles
  snappy: { type: 'spring', stiffness: 500, damping: 28, mass: 0.5 } as const,
  
  // Smooth, elegant spring - good for page transitions
  smooth: { type: 'spring', stiffness: 150, damping: 20, mass: 0.8 } as const,
  
  // Bouncy spring - fun for reveals
  bouncy: { type: 'spring', stiffness: 300, damping: 15, mass: 1 } as const,
  
  // Gentle spring - subtle movements
  gentle: { type: 'spring', stiffness: 100, damping: 20, mass: 1 } as const,
  
  // Magnetic button spring
  magnetic: { type: 'spring', stiffness: 150, damping: 15, mass: 0.1 } as const,
};

// ============================================
// EASING CURVES
// ============================================

export const easings = {
  // Apple-like ease
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  
  // Smooth in-out
  easeInOutCubic: [0.65, 0, 0.35, 1] as const,
  
  // Quick start, slow end
  easeOutQuart: [0.25, 1, 0.5, 1] as const,
  
  // Slow start, quick end
  easeInQuart: [0.5, 0, 0.75, 0] as const,
};

// ============================================
// TRANSITION PRESETS
// ============================================

export const transitions = {
  // Fast UI feedback
  fast: { duration: 0.15, ease: easings.easeOutExpo } as Transition,
  
  // Standard animations
  default: { duration: 0.4, ease: easings.easeOutExpo } as Transition,
  
  // Slow, cinematic
  slow: { duration: 0.8, ease: easings.easeOutExpo } as Transition,
  
  // Extra slow for reveals
  reveal: { duration: 1.2, ease: easings.easeOutExpo } as Transition,
};

// ============================================
// STAGGER CONFIGURATIONS
// ============================================

export const stagger = {
  fast: { staggerChildren: 0.05 },
  default: { staggerChildren: 0.1 },
  slow: { staggerChildren: 0.15 },
  verySlow: { staggerChildren: 0.2 },
};

// ============================================
// ANIMATION VARIANTS
// ============================================

// Fade variants
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: transitions.default,
  },
  exit: { 
    opacity: 0,
    transition: transitions.fast,
  },
};

// Slide up variants
export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { ...transitions.default, ...springs.smooth },
  },
  exit: { 
    opacity: 0, 
    y: 20,
    transition: transitions.fast,
  },
};

// Slide in from right variants
export const slideRightVariants: Variants = {
  hidden: { x: '100%' },
  visible: { 
    x: 0,
    transition: { ...transitions.default, ...springs.smooth },
  },
  exit: { 
    x: '100%',
    transition: transitions.default,
  },
};

// Scale variants
export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: transitions.default,
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: transitions.fast,
  },
};

// Menu item variants (for staggered lists)
export const menuItemVariants: Variants = {
  hidden: { opacity: 0, x: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: springs.bouncy,
  },
  exit: { 
    opacity: 0, 
    x: -20,
    transition: transitions.fast,
  },
};

// Container variants for staggered children
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      ...stagger.default,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      ...stagger.fast,
      staggerDirection: -1,
    },
  },
};

// Product card variants
export const productCardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: easings.easeOutExpo },
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: transitions.fast,
  },
};

// Image hover variants
export const imageHoverVariants: Variants = {
  rest: { scale: 1, opacity: 1 },
  hover: { scale: 1.05, opacity: 0 },
};

export const imageAltHoverVariants: Variants = {
  rest: { scale: 1.05, opacity: 0 },
  hover: { scale: 1, opacity: 1 },
};

// Button slide up variants
export const buttonSlideVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: springs.snappy,
  },
  exit: { 
    y: '100%', 
    opacity: 0,
    transition: transitions.fast,
  },
};

// Text reveal variants
export const textRevealVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 1, ease: easings.easeOutExpo },
  },
};

// Parallax helper function
export const createParallaxRange = (
  scrollYProgress: number,
  inputRange: [number, number] = [0, 1],
  outputRange: [number, number] = [0, -100]
): number => {
  const [inStart, inEnd] = inputRange;
  const [outStart, outEnd] = outputRange;
  const progress = (scrollYProgress - inStart) / (inEnd - inStart);
  return outStart + progress * (outEnd - outStart);
};

// Glow pulse keyframes helper
export const glowPulse = {
  boxShadow: [
    '0 0 10px hsl(var(--accent-sick) / 0.4)',
    '0 0 25px hsl(var(--accent-sick) / 0.6)',
    '0 0 10px hsl(var(--accent-sick) / 0.4)',
  ],
};

// Stagger container for lists
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Stagger item for list children
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easings.easeOutExpo },
  },
};
