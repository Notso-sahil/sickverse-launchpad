import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import { springs } from '@/lib/animations';

const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-background/60 backdrop-blur-md"
            onClick={closeCart}
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300, duration: 0.4 }}
            className="fixed right-0 top-0 bottom-0 z-[201] w-full max-w-md bg-background border-l border-border shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-sick" />
                <h2 className="text-lg font-bold uppercase tracking-wider">
                  Your Bag ({totalItems})
                </h2>
              </div>
              <motion.button
                onClick={closeCart}
                className="p-2 hover:bg-card rounded-lg transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full p-6 text-center"
                >
                  <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                  <h3 className="text-lg font-semibold uppercase tracking-wider mb-2">
                    Your bag is empty
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    Looks like you haven't added anything yet.
                  </p>
                  <motion.button
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 text-sick hover:text-sick-glow transition-colors font-semibold uppercase tracking-wider text-sm"
                    whileHover={{ x: 5 }}
                  >
                    Continue Shopping
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ) : (
                <div className="p-6 space-y-6">
                  {items.map((item, index) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05, ...springs.snappy }}
                      className="flex gap-4"
                    >
                      {/* Product Image */}
                      <div className="w-24 h-32 bg-card overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h3 className="font-semibold uppercase tracking-tight text-sm">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1">
                            Size: {item.size}
                          </p>
                          <p className="text-sm font-bold mt-2">${item.price}</p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border">
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                              className="p-2 hover:bg-card transition-colors"
                              whileTap={{ scale: 0.9 }}
                            >
                              <Minus className="w-3 h-3" />
                            </motion.button>
                            <span className="px-4 text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                              className="p-2 hover:bg-card transition-colors"
                              whileTap={{ scale: 0.9 }}
                            >
                              <Plus className="w-3 h-3" />
                            </motion.button>
                          </div>

                          <motion.button
                            onClick={() => removeItem(item.id, item.size)}
                            className="text-xs text-muted-foreground hover:text-destructive transition-colors uppercase tracking-wider"
                            whileHover={{ scale: 1.05 }}
                          >
                            Remove
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer with Checkout */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 bg-background">
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold">${totalPrice.toFixed(2)}</span>
                </div>

                <p className="text-xs text-muted-foreground mb-4">
                  Shipping and taxes calculated at checkout
                </p>

                {/* Checkout Button */}
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="block"
                >
                  <motion.button
                    className="w-full py-4 bg-sick text-primary-foreground font-semibold uppercase tracking-wider text-sm hover:bg-sick-glow transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Checkout
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>

                {/* Continue Shopping */}
                <motion.button
                  onClick={closeCart}
                  className="w-full mt-3 py-3 border border-border font-semibold uppercase tracking-wider text-sm hover:border-sick hover:text-sick transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Continue Shopping
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
