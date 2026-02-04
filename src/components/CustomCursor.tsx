import { useEffect, useRef, useCallback } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  
  // Use refs for position - NO useState for coordinates
  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isVisible = useRef(false);
  const isTouchDevice = useRef(true);

  // Direct DOM update for hover state
  const updateHoverState = useCallback(() => {
    if (!cursorRef.current) return;
    
    const crosshairs = cursorRef.current.querySelectorAll('.crosshair-line') as NodeListOf<HTMLElement>;
    
    crosshairs.forEach((line) => {
      if (isHovering.current) {
        line.style.transform = 'rotate(45deg) scale(1.3)';
      } else {
        line.style.transform = 'rotate(0deg) scale(1)';
      }
    });
  }, []);

  // RAF-based animation loop - direct DOM updates
  const animate = useCallback(() => {
    // Smooth lerp for fluid movement (0.15 = responsive but smooth)
    currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.15;
    currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.15;
    
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      cursorRef.current.style.opacity = isVisible.current ? '1' : '0';
    }

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Check for touch device
    isTouchDevice.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice.current) return;

    // Start animation loop
    requestRef.current = requestAnimationFrame(animate);

    // Mouse move - direct position update
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible.current) {
        isVisible.current = true;
      }
    };

    const handleMouseEnter = () => {
      isVisible.current = true;
    };
    
    const handleMouseLeave = () => {
      isVisible.current = false;
    };

    // Hover detection for interactive elements
    const handleElementHover = () => {
      isHovering.current = true;
      updateHoverState();
    };
    
    const handleElementLeave = () => {
      isHovering.current = false;
      updateHoverState();
    };

    // Event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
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
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      currentElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
      
      observer.disconnect();
    };
  }, [animate, updateHoverState]);

  // Add cursor hide class when mounted
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isTouchDevice.current) {
        document.documentElement.classList.add('custom-cursor-active');
      }
    }, 50);
    
    return () => {
      clearTimeout(timer);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && isTouchDevice.current) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        zIndex: 99999,
        willChange: 'transform',
        transform: 'translate3d(-100px, -100px, 0)',
        opacity: 0,
      }}
    >
      {/* Tactical Reticle Container */}
      <div className="relative" style={{ width: 40, height: 40, marginLeft: -20, marginTop: -20 }}>
        {/* Inner Core - 4px white dot with black outline */}
        <div 
          className="absolute top-1/2 left-1/2"
          style={{
            width: 4,
            height: 4,
            marginLeft: -2,
            marginTop: -2,
            backgroundColor: '#FFFFFF',
            borderRadius: '50%',
            boxShadow: '0 0 0 1px #000000',
          }}
        />
        
        {/* Top Crosshair Line */}
        <div 
          className="crosshair-line absolute left-1/2"
          style={{
            width: 2,
            height: 10,
            marginLeft: -1,
            top: 4,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 0 1px #000000',
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transformOrigin: 'center bottom',
          }}
        />
        
        {/* Bottom Crosshair Line */}
        <div 
          className="crosshair-line absolute left-1/2"
          style={{
            width: 2,
            height: 10,
            marginLeft: -1,
            bottom: 4,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 0 1px #000000',
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transformOrigin: 'center top',
          }}
        />
        
        {/* Left Crosshair Line */}
        <div 
          className="crosshair-line absolute top-1/2"
          style={{
            width: 10,
            height: 2,
            marginTop: -1,
            left: 4,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 0 1px #000000',
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transformOrigin: 'right center',
          }}
        />
        
        {/* Right Crosshair Line */}
        <div 
          className="crosshair-line absolute top-1/2"
          style={{
            width: 10,
            height: 2,
            marginTop: -1,
            right: 4,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 0 0 1px #000000',
            transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transformOrigin: 'left center',
          }}
        />
      </div>
    </div>
  );
};

export default CustomCursor;
