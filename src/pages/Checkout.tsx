import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import { useCart } from '@/contexts/CartContext';
import { cn } from '@/lib/utils';
import SEO from '@/components/SEO';

type Step = 'shipping' | 'payment' | 'confirmation';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<Step>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'upi'>('card');

  const shippingCost = totalPrice > 150 ? 0 : 10;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shippingCost + tax;

  const steps: { key: Step; label: string }[] = [
    { key: 'shipping', label: 'Shipping' },
    { key: 'payment', label: 'Payment' },
    { key: 'confirmation', label: 'Confirm' },
  ];

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('confirmation');
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    clearCart();
    navigate('/');
  };

  if (items.length === 0 && currentStep !== 'confirmation') {
    return (
      <>
        <SEO title="Checkout" description="Complete your Sickverse order securely." />
        <CustomCursor />
        <Navigation />
        <main className="min-h-screen bg-background pt-32 pb-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-3xl font-bold uppercase tracking-wider mb-4">Your cart is empty</h1>
            <Link to="/#drop" className="text-sick hover:text-sick-glow transition-colors">
              Continue Shopping
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <SEO title="Checkout" description="Complete your Sickverse order securely with free shipping over $150." />
      <CustomCursor />
      <Navigation />
      
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="container mx-auto px-6">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-sick transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Back to Shop</span>
          </Link>

          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8">
            Checkout
          </h1>

          {/* Step Indicator */}
          <div className="flex items-center gap-4 mb-12">
            {steps.map((step, index) => (
              <React.Fragment key={step.key}>
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                    currentStep === step.key 
                      ? "bg-sick text-primary-foreground" 
                      : steps.findIndex(s => s.key === currentStep) > index
                        ? "bg-sick/30 text-sick"
                        : "bg-card text-muted-foreground"
                  )}>
                    {steps.findIndex(s => s.key === currentStep) > index ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className={cn(
                    "text-sm font-semibold uppercase tracking-wider hidden sm:block",
                    currentStep === step.key ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-px bg-border" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Form */}
            <div>
              {currentStep === 'shipping' && (
                <motion.form
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handleShippingSubmit}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-6">
                    Shipping Information
                  </h2>

                  <div>
                    <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={shippingInfo.email}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                      className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                        className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                        ZIP
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.zip}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                        className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-sick text-primary-foreground font-semibold uppercase tracking-wider hover:bg-sick-glow transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Continue to Payment
                  </motion.button>
                </motion.form>
              )}

              {currentStep === 'payment' && (
                <motion.form
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onSubmit={handlePaymentSubmit}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-6">
                    Payment Method
                  </h2>

                  <div className="space-y-4">
                    {[
                      { id: 'card', label: 'Credit Card', icon: CreditCard },
                      { id: 'paypal', label: 'PayPal', icon: null },
                      { id: 'upi', label: 'UPI', icon: null },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={cn(
                          "flex items-center gap-4 p-4 border cursor-pointer transition-colors",
                          paymentMethod === method.id 
                            ? "border-sick bg-sick/5" 
                            : "border-border hover:border-sick/50"
                        )}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id as any)}
                          className="sr-only"
                        />
                        <div className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                          paymentMethod === method.id ? "border-sick" : "border-muted-foreground"
                        )}>
                          {paymentMethod === method.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-sick" />
                          )}
                        </div>
                        {method.icon && <method.icon className="w-5 h-5 text-muted-foreground" />}
                        <span className="font-semibold">{method.label}</span>
                      </label>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4 mt-6">
                      <div>
                        <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                            Expiry
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
                            CVC
                          </label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full bg-card border border-border px-4 py-3 focus:border-sick focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <motion.button
                      type="button"
                      onClick={() => setCurrentStep('shipping')}
                      className="flex-1 py-4 border border-border font-semibold uppercase tracking-wider hover:border-sick transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Back
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="flex-1 py-4 bg-sick text-primary-foreground font-semibold uppercase tracking-wider hover:bg-sick-glow transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Review Order
                    </motion.button>
                  </div>
                </motion.form>
              )}

              {currentStep === 'confirmation' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-6">
                    Review Your Order
                  </h2>

                  <div className="p-6 border border-border bg-card space-y-4">
                    <h3 className="font-semibold uppercase tracking-wider">Shipping To</h3>
                    <p className="text-muted-foreground text-sm">
                      {shippingInfo.firstName} {shippingInfo.lastName}<br />
                      {shippingInfo.address}<br />
                      {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zip}<br />
                      {shippingInfo.email}
                    </p>
                  </div>

                  <div className="p-6 border border-border bg-card">
                    <h3 className="font-semibold uppercase tracking-wider mb-2">Payment Method</h3>
                    <p className="text-muted-foreground text-sm capitalize">{paymentMethod}</p>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      type="button"
                      onClick={() => setCurrentStep('payment')}
                      className="flex-1 py-4 border border-border font-semibold uppercase tracking-wider hover:border-sick transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Back
                    </motion.button>
                    <motion.button
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      className={cn(
                        "flex-1 py-4 font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors",
                        isProcessing 
                          ? "bg-muted text-muted-foreground" 
                          : "bg-sick text-primary-foreground hover:bg-sick-glow"
                      )}
                      whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                      whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                    >
                      {isProcessing ? (
                        <span className="animate-pulse">Processing...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          Place Order
                        </>
                      )}
                    </motion.button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-2">
                    <Lock className="w-3 h-3" />
                    Your payment information is secure and encrypted
                  </p>
                </motion.div>
              )}
            </div>

            {/* Right: Order Summary */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="p-6 border border-border bg-card">
                <h2 className="text-lg font-bold uppercase tracking-wider mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                      <div className="w-16 h-20 bg-background overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold uppercase tracking-tight">
                          {item.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Size: {item.size} · Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-bold mt-1">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                    <span>Total</span>
                    <span className="text-sick">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Checkout;
