import React, { useEffect, useRef } from 'react';

interface SmoothScrollProps {
  children: React.ReactNode;
}

const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  const scrollingContainerRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);
  const currentScrollY = useRef(0);
  const animationFrame = useRef<number>();

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const smoothScroll = () => {
      currentScrollY.current = lerp(currentScrollY.current, scrollY.current, 0.08);

      if (scrollingContainerRef.current) {
        scrollingContainerRef.current.style.transform = `translateY(-${currentScrollY.current}px)`;
      }

      animationFrame.current = requestAnimationFrame(smoothScroll);
    };

    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };

    const setBodyHeight = () => {
      if (scrollingContainerRef.current) {
        document.body.style.height = `${scrollingContainerRef.current.scrollHeight}px`;
      }
    };

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      setBodyHeight();
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', setBodyHeight);
      animationFrame.current = requestAnimationFrame(smoothScroll);
    }

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', setBodyHeight);
      document.body.style.height = '';
    };
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <div
      ref={scrollingContainerRef}
      className="fixed top-0 left-0 w-full will-change-transform"
    >
      {children}
    </div>
  );
};

export default SmoothScroll;
