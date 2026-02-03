import React, { useEffect, useRef, useCallback, useState } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Check for touch device on mount
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  // RAF-based animation loop for zero-lag cursor
  const animate = useCallback(() => {
    // Dot follows cursor with high responsiveness (lerp factor 0.35)
    dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.35;
    dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.35;
    
    // Ring follows with more delay (lerp factor 0.15)
    ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
    ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0)`;
    }
    
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
    }

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  // Mouse move handler - direct position update
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mousePos.current.x = e.clientX;
    mousePos.current.y = e.clientY;
    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  useEffect(() => {
    if (isTouchDevice) return;

    // Start animation loop
    requestRef.current = requestAnimationFrame(animate);

    // Mouse events
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Hover detection for interactive elements
    const handleElementHover = () => setIsHovering(true);
    const handleElementLeave = () => setIsHovering(false);

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Add hover listeners to interactive elements
    const addHoverListeners = () => {
      const selectors = 'a, button, [data-cursor-hover], input, textarea, select, [role="button"]';
      const elements = document.querySelectorAll(selectors);
      elements.forEach((el) => {
        el.addEventListener('mouseenter', handleElementHover);
        el.addEventListener('mouseleave', handleElementLeave);
      });
      return elements;
    };

    let currentElements = addHoverListeners();

    // MutationObserver for dynamically added elements
    const observer = new MutationObserver(() => {
      currentElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
      currentElements = addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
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
  }, [isTouchDevice, animate, handleMouseMove]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Small center dot - GPU accelerated */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          willChange: 'transform',
        }}
      >
        <div
          className="w-2 h-2 -ml-1 -mt-1 rounded-full bg-sick transition-all duration-150 ease-out"
          style={{
            transform: isHovering ? 'scale(0)' : isClicking ? 'scale(0.5)' : 'scale(1)',
            opacity: isVisible ? 1 : 0,
          }}
        />
      </div>

      {/* Outer ring with mix-blend-difference - GPU accelerated */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          willChange: 'transform',
        }}
      >
        <div
          className="rounded-full mix-blend-difference transition-all duration-300 ease-out"
          style={{
            width: isHovering ? 80 : 40,
            height: isHovering ? 80 : 40,
            marginLeft: isHovering ? -40 : -20,
            marginTop: isHovering ? -40 : -20,
            backgroundColor: isHovering ? 'hsl(168, 100%, 48%)' : 'transparent',
            border: isHovering ? 'none' : '1px solid hsl(168, 100%, 48%)',
            opacity: isVisible ? (isHovering ? 0.9 : 0.6) : 0,
            transform: isClicking ? 'scale(0.9)' : 'scale(1)',
          }}
        />
      </div>

      {/* Global cursor hide */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
