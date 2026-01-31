import React, { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Use motion values for smoother performance
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configurations for different elements
  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const slowSpringConfig = { stiffness: 150, damping: 20, mass: 0.8 };

  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);
  
  const ringX = useSpring(mouseX, slowSpringConfig);
  const ringY = useSpring(mouseY, slowSpringConfig);

  // Check for touch device
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  // Memoized event handlers
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
    setIsVisible(true);
  }, [mouseX, mouseY]);

  const handleMouseDown = useCallback(() => setIsClicking(true), []);
  const handleMouseUp = useCallback(() => setIsClicking(false), []);
  const handleMouseEnter = useCallback(() => setIsVisible(true), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    if (isTouchDevice) return;

    // Event handlers for hoverable elements
    const handleElementHover = () => setIsHovering(true);
    const handleElementLeave = () => setIsHovering(false);

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Use MutationObserver to handle dynamically added elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover], input, textarea, select');
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleElementHover);
        el.addEventListener('mouseleave', handleElementLeave);
      });
      return interactiveElements;
    };

    let currentElements = addHoverListeners();

    const observer = new MutationObserver(() => {
      // Clean up old listeners
      currentElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
      // Add new listeners
      currentElements = addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      currentElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
      
      observer.disconnect();
    };
  }, [isTouchDevice, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseEnter, handleMouseLeave]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Small center dot - always visible, shrinks on hover */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <motion.div
          className="w-2 h-2 -ml-1 -mt-1 rounded-full bg-sick"
          animate={{
            scale: isHovering ? 0 : isClicking ? 0.5 : 1,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        />
      </motion.div>

      {/* Outer ring - follows with slight delay, expands on hover */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
        }}
      >
        <motion.div
          className="rounded-full mix-blend-difference"
          animate={{
            width: isHovering ? 80 : 40,
            height: isHovering ? 80 : 40,
            marginLeft: isHovering ? -40 : -20,
            marginTop: isHovering ? -40 : -20,
            backgroundColor: isHovering ? 'hsl(168, 100%, 48%)' : 'transparent',
            borderWidth: isHovering ? 0 : 1,
            borderColor: 'hsl(168, 100%, 48%)',
            opacity: isVisible ? (isHovering ? 0.9 : 0.6) : 0,
            scale: isClicking ? 0.9 : 1,
          }}
          transition={{ 
            duration: 0.3, 
            ease: [0.16, 1, 0.3, 1],
            backgroundColor: { duration: 0.2 },
          }}
          style={{
            borderStyle: 'solid',
          }}
        />
      </motion.div>

      {/* Magnetic text label for special interactions */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997]"
        style={{
          x: ringX,
          y: ringY,
        }}
      >
        <motion.div
          className="flex items-center justify-center text-[10px] font-bold uppercase tracking-wider text-background"
          animate={{
            width: isHovering ? 80 : 0,
            height: isHovering ? 80 : 0,
            marginLeft: isHovering ? -40 : 0,
            marginTop: isHovering ? -40 : 0,
            opacity: isHovering ? 1 : 0,
          }}
          transition={{ 
            duration: 0.3, 
            ease: [0.16, 1, 0.3, 1],
            opacity: { delay: isHovering ? 0.1 : 0, duration: 0.2 }
          }}
        >
          {/* Can add dynamic text here based on hovered element */}
        </motion.div>
      </motion.div>

      {/* Global cursor hide */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
