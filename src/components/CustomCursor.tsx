import { useEffect, useRef, useCallback } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  
  // Use refs for all position tracking - NO useState for coordinates
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isClicking = useRef(false);
  const isVisible = useRef(false);
  const isTouchDevice = useRef(true);

  // Direct DOM updates for hover/click states - no re-renders
  const updateCursorState = useCallback(() => {
    if (!dotRef.current || !ringRef.current) return;
    
    const dotInner = dotRef.current.querySelector('.cursor-dot') as HTMLElement;
    const ringInner = ringRef.current.querySelector('.cursor-ring') as HTMLElement;
    
    if (!dotInner || !ringInner) return;

    // Dot state
    if (isHovering.current) {
      dotInner.style.transform = 'scale(0)';
      dotInner.style.opacity = '0';
    } else if (isClicking.current) {
      dotInner.style.transform = 'scale(0.5)';
      dotInner.style.opacity = '1';
    } else {
      dotInner.style.transform = 'scale(1)';
      dotInner.style.opacity = isVisible.current ? '1' : '0';
    }

    // Ring state - expand 3x on hover
    if (isHovering.current) {
      ringInner.style.width = '80px';
      ringInner.style.height = '80px';
      ringInner.style.marginLeft = '-40px';
      ringInner.style.marginTop = '-40px';
      ringInner.style.backgroundColor = 'hsl(168, 100%, 48%)';
      ringInner.style.borderColor = 'transparent';
      ringInner.style.opacity = '0.85';
    } else {
      ringInner.style.width = '40px';
      ringInner.style.height = '40px';
      ringInner.style.marginLeft = '-20px';
      ringInner.style.marginTop = '-20px';
      ringInner.style.backgroundColor = 'transparent';
      ringInner.style.borderColor = 'hsl(168, 100%, 48%)';
      ringInner.style.opacity = isVisible.current ? '0.6' : '0';
    }

    if (isClicking.current && !isHovering.current) {
      ringInner.style.transform = 'scale(0.85)';
    } else {
      ringInner.style.transform = 'scale(1)';
    }
  }, []);

  // RAF-based animation loop - updates DOM directly via refs
  const animate = useCallback(() => {
    // Dot follows cursor with 1:1 tracking (zero lag)
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
    }
    
    // Ring follows with spring-like lag (stiffness: 250, damping: 20 equivalent)
    // Using lerp factor of 0.12 for premium fluid feel
    ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
    ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;
    
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
    }

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  // Check for touch device and setup cursor
  useEffect(() => {
    // Check for touch device
    isTouchDevice.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice.current) return;

    // Start animation loop
    requestRef.current = requestAnimationFrame(animate);

    // Mouse move - direct position update, zero overhead
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible.current) {
        isVisible.current = true;
        updateCursorState();
      }
    };

    const handleMouseDown = () => {
      isClicking.current = true;
      updateCursorState();
    };
    
    const handleMouseUp = () => {
      isClicking.current = false;
      updateCursorState();
    };
    
    const handleMouseEnter = () => {
      isVisible.current = true;
      updateCursorState();
    };
    
    const handleMouseLeave = () => {
      isVisible.current = false;
      updateCursorState();
    };

    // Hover detection for interactive elements
    const handleElementHover = () => {
      isHovering.current = true;
      updateCursorState();
    };
    
    const handleElementLeave = () => {
      isHovering.current = false;
      updateCursorState();
    };

    // Event listeners with passive flag for performance
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Add hover listeners to interactive elements
    const addHoverListeners = () => {
      const selectors = 'a, button, [data-cursor-hover], input, textarea, select, [role="button"], .product-card, .thumbnail-item';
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
  }, [animate, updateCursorState]);

  // Add cursor hide class when JS loaded - must be after other hooks
  useEffect(() => {
    // Wait for touch detection
    const timer = setTimeout(() => {
      if (!isTouchDevice.current) {
        document.documentElement.classList.add('custom-cursor-active');
      }
    }, 100);
    
    return () => {
      clearTimeout(timer);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  // Don't render on touch devices (but hooks still run)
  if (typeof window !== 'undefined' && isTouchDevice.current) {
    return null;
  }

  return (
    <>
      {/* Small center dot - instant tracking, GPU accelerated */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      >
        <div
          className="cursor-dot w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full bg-white"
          style={{
            willChange: 'transform, opacity',
            transition: 'transform 0.15s ease-out, opacity 0.15s ease-out',
            opacity: 0,
          }}
        />
      </div>

      {/* Outer ring with mix-blend-difference - lag-follow effect */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          willChange: 'transform',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      >
        <div
          className="cursor-ring rounded-full mix-blend-difference"
          style={{
            width: 40,
            height: 40,
            marginLeft: -20,
            marginTop: -20,
            backgroundColor: 'transparent',
            border: '1.5px solid hsl(168, 100%, 48%)',
            willChange: 'width, height, margin, background-color, border-color, transform, opacity',
            transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), margin 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease-out, border-color 0.3s ease-out, transform 0.15s ease-out, opacity 0.2s ease-out',
            opacity: 0,
          }}
        />
      </div>
    </>
  );
};

export default CustomCursor;
