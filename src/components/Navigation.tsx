import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#drop', label: 'Drop' },
  { href: '/#mission', label: 'Mission' },
  { href: '/#contact', label: 'Contact' },
];

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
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

  // Handle hash links
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.includes('#')) {
      const hash = href.split('#')[1];
      if (hash && location.pathname === '/') {
        const element = document.getElementById(hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav
        className={cn(
          'fixed top-4 left-4 right-4 z-50 rounded-lg transition-all duration-500',
          isScrolled 
            ? 'bg-background/60 backdrop-blur-xl border border-border/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' 
            : 'bg-background/20 backdrop-blur-md border border-border/20'
        )}
        style={{ 
          scale: navScale,
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glass highlight effect */}
        <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sick/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
        
        <motion.div 
          className="container mx-auto flex items-center justify-between px-6"
          style={{ paddingTop: navPaddingY, paddingBottom: navPaddingY }}
        >
          {/* Logo */}
          <Link to="/" className="group relative" data-cursor-hover>
            <motion.span 
              className="text-xl font-black uppercase tracking-tight block"
              style={{ scale: logoSize }}
            >
              Sick<span className="text-sick">verse</span>
            </motion.span>
            {/* Logo glow on hover */}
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
                {/* Animated underline */}
                <span className="absolute -bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-sick to-sick-glow transition-all duration-300 group-hover:w-full" />
                {/* Glow effect */}
                <span className="absolute -bottom-0 left-0 h-[2px] w-0 bg-sick blur-sm transition-all duration-300 group-hover:w-full opacity-60" />
              </Link>
            ))}
            
            {/* Cart Icon */}
            <button 
              className="relative p-2 text-muted-foreground hover:text-foreground transition-colors group"
              data-cursor-hover
            >
              <ShoppingBag className="w-5 h-5" />
              {/* Cart count badge */}
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-sick rounded-full text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative z-50 p-2 text-foreground"
            data-cursor-hover
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              className="fixed inset-y-0 right-0 w-full max-w-sm z-40 bg-background/95 backdrop-blur-xl border-l border-border/50 md:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Glass effect */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-sick/20 to-transparent" />
              </div>
              
              <div className="flex h-full flex-col items-start justify-center px-12 gap-6">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index + 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.href}
                      className="text-5xl font-black uppercase tracking-tight text-foreground hover:text-sick transition-colors relative group"
                      onClick={() => handleNavClick(link.href)}
                    >
                      {link.label}
                      <span className="absolute -bottom-2 left-0 h-1 w-0 bg-sick transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </motion.div>
                ))}
                
                {/* Mobile Cart */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 pt-8 border-t border-border/30 w-full"
                >
                  <button className="flex items-center gap-4 text-muted-foreground hover:text-sick transition-colors">
                    <ShoppingBag className="w-6 h-6" />
                    <span className="text-lg font-semibold uppercase tracking-wider">Cart (0)</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
