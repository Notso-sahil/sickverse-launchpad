import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Instagram, Twitter } from 'lucide-react';
import { springs, containerVariants, menuItemVariants } from '@/lib/animations';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavClick: (href: string) => void;
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#drop', label: 'Drop' },
  { href: '/#mission', label: 'Mission' },
  { href: '/#contact', label: 'Contact' },
];

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onNavClick }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            className="fixed inset-0 z-[90] bg-background/90 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          
          {/* Full-screen menu */}
          <motion.div
            className="fixed inset-0 z-[91] flex flex-col md:hidden overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {/* Large SICK watermark */}
              <motion.span
                className="absolute -right-10 top-1/4 text-[20vw] font-black text-sick/5 select-none"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                SICK
              </motion.span>
              
              {/* Gradient orb */}
              <motion.div
                className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-sick/10 blur-3xl"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, ...springs.smooth }}
              />
            </div>

            {/* Navigation Links */}
            <motion.nav
              className="flex-1 flex flex-col justify-center px-8 pt-20"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  variants={menuItemVariants}
                  custom={index}
                  className="py-4"
                >
                  <Link
                    to={link.href}
                    onClick={() => onNavClick(link.href)}
                    className="group flex items-center gap-4"
                  >
                    {/* Index number */}
                    <span className="text-sm font-mono text-sick/60 w-8">
                      0{index + 1}
                    </span>
                    
                    {/* Link text */}
                    <span className="text-5xl sm:text-6xl font-black uppercase tracking-tighter text-foreground group-hover:text-sick transition-colors duration-300">
                      {link.label}
                    </span>
                    
                    {/* Animated line */}
                    <motion.span
                      className="flex-1 h-px bg-gradient-to-r from-sick/40 to-transparent origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            {/* Bottom section */}
            <motion.div
              className="px-8 pb-12 space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* Cart button - large touch target */}
              <button 
                className="w-full py-5 flex items-center justify-center gap-3 bg-sick text-primary-foreground font-semibold uppercase tracking-wider active:scale-98 transition-transform"
                onClick={onClose}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>View Cart (0)</span>
              </button>
              
              {/* Social links */}
              <div className="flex items-center justify-center gap-8">
                <a 
                  href="#" 
                  className="p-4 text-muted-foreground hover:text-sick transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="p-4 text-muted-foreground hover:text-sick transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
              
              {/* Tagline */}
              <p className="text-center text-xs text-muted-foreground uppercase tracking-widest">
                Be Sick. Be Different.
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
