import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronDown, ShoppingBag, Heart, Loader2 } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import MagneticButton from '@/components/MagneticButton';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import SEO from '@/components/SEO';

// Import product images
import hoodie1 from '@/assets/products/hoodie-1.jpg';
import hoodie1Alt from '@/assets/products/hoodie-1-alt.jpg';
import hoodie2 from '@/assets/products/hoodie-2.jpg';
import hoodie2Alt from '@/assets/products/hoodie-2-alt.jpg';
import tee1 from '@/assets/products/tee-1.jpg';
import tee1Alt from '@/assets/products/tee-1-alt.jpg';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

// Mock product data
const mockProduct = {
  id: 'hoodie-1',
  name: 'SICK OVERSIZED HOODIE',
  price: 189,
  description: 'Premium heavyweight cotton hoodie with oversized fit. Features the iconic "SICK" embroidered logo and custom hardware. Made for those who refuse to blend in.',
  material: '100% Premium Cotton, 400gsm',
  fit: 'Oversized',
  images: [hoodie1, hoodie1Alt, hoodie2, hoodie2Alt, tee1, tee1Alt],
};

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, isOpen, onToggle }) => {
  return (
    <div className="border-t border-border">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left group"
        data-cursor-hover
      >
        <span className="text-sm font-semibold uppercase tracking-wider text-foreground group-hover:text-sick transition-colors">
          {title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm text-muted-foreground leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { addItem } = useCart();

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    
    setIsAdding(true);
    await addItem({
      id: mockProduct.id,
      name: mockProduct.name,
      price: mockProduct.price,
      size: selectedSize,
      image: mockProduct.images[0],
    });
    setIsAdding(false);
  };

  return (
    <SmoothScroll>
      <SEO 
        title={mockProduct.name}
        description={mockProduct.description}
        type="product"
        product={{
          price: mockProduct.price,
          currency: 'USD',
          availability: 'in stock',
        }}
      />
      <CustomCursor />
      <Navigation />
      
      <main className="min-h-screen bg-background pt-20">
        {/* Back Button */}
        <div className="container mx-auto px-6 py-6">
          <Link 
            to="/#drop" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-sick transition-colors group"
            data-cursor-hover
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium uppercase tracking-wider">Back to Drop</span>
          </Link>
        </div>

        {/* Product Layout */}
        <div className="container mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            
            {/* Left: Scrollable Image Gallery */}
            <div className="space-y-4">
              {mockProduct.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="relative aspect-[3/4] overflow-hidden bg-card cursor-pointer"
                  onClick={() => setSelectedImage(index)}
                  data-cursor-hover
                >
                  <motion.img
                    src={image}
                    alt={`${mockProduct.name} view ${index + 1} - Sickverse premium streetwear hoodie`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                  
                  {/* Image overlay on hover */}
                  <motion.div 
                    className="absolute inset-0 bg-sick/10 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Right: Sticky Product Details */}
            <div className="lg:sticky lg:top-28 lg:self-start space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Product Title & Price */}
                <div className="space-y-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-sick">
                    New Season
                  </span>
                  <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
                    {mockProduct.name}
                  </h1>
                  <p className="text-2xl font-bold text-foreground">
                    ${mockProduct.price}
                  </p>
                </div>

                {/* Description */}
                <div className="mt-8 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {mockProduct.description}
                  </p>
                  <div className="flex gap-8 text-sm">
                    <div>
                      <span className="text-muted-foreground">Material: </span>
                      <span className="text-foreground">{mockProduct.material}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Fit: </span>
                      <span className="text-foreground">{mockProduct.fit}</span>
                    </div>
                  </div>
                </div>

                {/* Size Picker */}
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Select Size
                    </span>
                    <button 
                      className="text-xs text-sick hover:underline underline-offset-4"
                      data-cursor-hover
                    >
                      Size Guide
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-6 gap-3">
                    {sizes.map((size) => (
                      <motion.button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "relative py-3 text-sm font-semibold uppercase tracking-wider transition-colors",
                          "border border-border hover:border-sick",
                          selectedSize === size 
                            ? "bg-background text-sick border-sick" 
                            : "bg-card text-foreground"
                        )}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        data-cursor-hover
                      >
                        {size}
                        
                        {/* Glowing border effect when selected */}
                        <AnimatePresence>
                          {selectedSize === size && (
                            <motion.div
                              className="absolute inset-0 border-2 border-sick"
                              initial={{ opacity: 0 }}
                              animate={{ 
                                opacity: 1,
                                boxShadow: [
                                  '0 0 10px hsl(var(--accent-sick) / 0.4)',
                                  '0 0 25px hsl(var(--accent-sick) / 0.6)',
                                  '0 0 10px hsl(var(--accent-sick) / 0.4)',
                                ]
                              }}
                              exit={{ opacity: 0 }}
                              transition={{ 
                                boxShadow: { 
                                  repeat: Infinity, 
                                  duration: 2,
                                  ease: 'easeInOut'
                                }
                              }}
                            />
                          )}
                        </AnimatePresence>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Add to Cart & Wishlist */}
                <div className="mt-10 flex gap-4">
                  <MagneticButton 
                    onClick={handleAddToCart}
                    className={cn(
                      "flex-1 py-5 flex items-center justify-center gap-3 font-semibold uppercase tracking-wider text-sm transition-all",
                      selectedSize && !isAdding
                        ? "bg-sick text-primary-foreground hover:bg-sick-glow" 
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    )}
                    disabled={!selectedSize || isAdding}
                  >
                    {isAdding ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <ShoppingBag className="w-5 h-5" />
                    )}
                    {isAdding ? 'Adding...' : selectedSize ? 'Add to Bag' : 'Select Size'}
                  </MagneticButton>
                  
                  <motion.button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={cn(
                      "w-16 h-16 flex items-center justify-center border transition-colors",
                      isWishlisted 
                        ? "border-sick bg-sick/10" 
                        : "border-border hover:border-sick"
                    )}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    data-cursor-hover
                  >
                    <Heart 
                      className={cn(
                        "w-5 h-5 transition-colors",
                        isWishlisted ? "fill-sick text-sick" : "text-foreground"
                      )} 
                    />
                  </motion.button>
                </div>

                {/* Accordion Details */}
                <div className="mt-12">
                  <AccordionItem
                    title="Shipping & Returns"
                    isOpen={openAccordion === 'shipping'}
                    onToggle={() => toggleAccordion('shipping')}
                  >
                    <div className="space-y-4">
                      <p>
                        <strong>Free Shipping</strong> on all orders over $150. Standard delivery takes 3-5 business days.
                      </p>
                      <p>
                        Express shipping available at checkout for next-day delivery in select areas.
                      </p>
                      <p>
                        Returns accepted within 14 days of delivery. Items must be unworn with original tags attached.
                      </p>
                    </div>
                  </AccordionItem>
                  
                  <AccordionItem
                    title="Care Instructions"
                    isOpen={openAccordion === 'care'}
                    onToggle={() => toggleAccordion('care')}
                  >
                    <div className="space-y-2">
                      <p>• Machine wash cold with like colors</p>
                      <p>• Do not bleach</p>
                      <p>• Tumble dry low</p>
                      <p>• Iron on low heat if needed</p>
                      <p>• Do not dry clean</p>
                    </div>
                  </AccordionItem>
                  
                  <AccordionItem
                    title="The SICK Guarantee"
                    isOpen={openAccordion === 'guarantee'}
                    onToggle={() => toggleAccordion('guarantee')}
                  >
                    <p>
                      Every SICKVERSE piece is crafted with premium materials and designed to last. 
                      If you're not completely satisfied, we'll make it right. That's the SICK promise.
                    </p>
                  </AccordionItem>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </SmoothScroll>
  );
};

export default ProductDetail;
