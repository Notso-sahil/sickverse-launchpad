import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavClick: (href: string) => void;
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#drop', label: 'Shop' },
  { href: '/about', label: 'About' },
];

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onNavClick }) => {
  const { toggleCart, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[90] bg-background/95 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          
          {/* Menu */}
          <motion.div
            className="fixed inset-0 z-[91] flex flex-col md:hidden pt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Navigation Links */}
            <nav className="flex-1 flex flex-col justify-center px-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="py-3"
                >
                  <Link
                    to={link.href}
                    onClick={() => onNavClick(link.href)}
                    className="text-3xl font-semibold text-foreground hover:text-sick transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom section */}
            <motion.div
              className="px-6 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <button 
                className="w-full py-4 flex items-center justify-center gap-2 bg-foreground text-background font-medium text-sm active:scale-98 transition-transform"
                onClick={() => {
                  onClose();
                  toggleCart();
                }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Cart ({totalItems})</span>
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
