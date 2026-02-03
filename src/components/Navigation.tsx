import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { springs, transitions } from '@/lib/animations';
import { useCart } from '@/contexts/CartContext';
import MobileMenu from './MobileMenu';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#drop', label: 'Drop' },
  { href: '/about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { toggleCart, totalItems } = useCart();
  
  const { scrollY } = useScroll();
  
  // Transform values for shrink effect
  const navScale = useTransform(scrollY, [0, 100], [1, 0.98]);
  const navPaddingY = useTransform(scrollY, [0, 100], [24, 12]);
  const logoSize = useTransform(scrollY, [0, 100], [1.25, 1.1]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Handle hash links
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.includes('#')) {
      const hash = href.split('#')[1];
      if (hash && location.pathname === '/') {
        setTimeout(() => {
          const element = document.getElementById(hash);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  return (
    <>
      <motion.nav
        className={cn(
          'fixed top-4 left-4 right-4 z-[100] rounded-lg transition-all duration-500',
          isScrolled 
            ? 'bg-background/70 backdrop-blur-xl border border-border/50 shadow-[0_8px_32px_rgba(0,0,0,0.5)]' 
            : 'bg-background/30 backdrop-blur-lg border border-border/20'
        )}
        style={{ scale: navScale }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, ...transitions.slow }}
      >
        {/* Glass highlight effect */}
        <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sick/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <motion.div 
          className="container mx-auto flex items-center justify-between px-4 sm:px-6"
          style={{ paddingTop: navPaddingY, paddingBottom: navPaddingY }}
        >
          {/* Logo */}
          <Link to="/" className="group relative" data-cursor-hover>
            <motion.span 
              className="text-lg sm:text-xl font-black uppercase tracking-tight block"
              style={{ scale: logoSize }}
            >
              Sick<span className="text-sick">verse</span>
            </motion.span>
            <span className="absolute inset-0 blur-xl bg-sick/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => handleNavClick(link.href)}
                className="relative text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground group py-2"
                data-cursor-hover
              >
                {link.label}
                <span className="absolute -bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-sick to-sick-glow transition-all duration-300 group-hover:w-full" />
                <span className="absolute -bottom-0 left-0 h-[2px] w-0 bg-sick blur-sm transition-all duration-300 group-hover:w-full opacity-60" />
              </Link>
            ))}
            
            {/* Cart Icon */}
            <motion.button 
              onClick={toggleCart}
              className="relative p-2 text-muted-foreground hover:text-foreground transition-colors group"
              data-cursor-hover
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag className="w-5 h-5" />
              <motion.span 
                key={totalItems}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-sick rounded-full text-[10px] font-bold flex items-center justify-center text-primary-foreground"
              >
                {totalItems}
              </motion.span>
            </motion.button>
          </div>

          {/* Mobile Menu Button - Large touch target */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative z-50 p-3 -mr-2 text-foreground touch-manipulation"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={springs.snappy}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={springs.snappy}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </motion.nav>

      {/* Full-screen Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)}
        onNavClick={handleNavClick}
      />
    </>
  );
};

export default Navigation;
