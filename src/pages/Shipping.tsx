import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Truck, RotateCcw, Globe, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SEO from '@/components/SEO';

const Shipping: React.FC = () => {
  const shippingOptions = [
    {
      icon: Truck,
      title: 'Standard Shipping',
      time: '5-7 Business Days',
      price: 'Free over $150',
      description: 'Reliable delivery to your doorstep with tracking included.',
    },
    {
      icon: Clock,
      title: 'Express Shipping',
      time: '2-3 Business Days',
      price: '$15.00',
      description: 'Faster delivery for when you need your SICK gear quick.',
    },
    {
      icon: Globe,
      title: 'International',
      time: '7-14 Business Days',
      price: 'From $25.00',
      description: 'We ship worldwide. Duties and taxes may apply.',
    },
  ];

  return (
    <>
      <SEO 
        title="Shipping & Returns"
        description="Free shipping over $150. 14-day hassle-free returns. Worldwide delivery available. Learn about Sickverse shipping options and return policy."
      />
      <CustomCursor />
      <Navigation />
      
      <main className="min-h-screen bg-background pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-sick transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Back to Home</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
              Shipping & Returns
            </h1>
            <p className="text-muted-foreground mb-12">
              Everything you need to know about getting your SICK gear.
            </p>

            {/* Shipping Options */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground mb-8">
                Shipping Options
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {shippingOptions.map((option, index) => (
                  <motion.div
                    key={option.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 border border-border bg-card hover:border-sick transition-colors"
                  >
                    <option.icon className="w-8 h-8 text-sick mb-4" />
                    <h3 className="font-bold uppercase tracking-wider mb-2">{option.title}</h3>
                    <p className="text-sick font-semibold text-sm mb-1">{option.time}</p>
                    <p className="text-muted-foreground text-sm mb-3">{option.price}</p>
                    <p className="text-muted-foreground text-sm">{option.description}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Returns Policy */}
            <section className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <RotateCcw className="w-8 h-8 text-sick" />
                <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground">
                  14-Day Return Policy
                </h2>
              </div>
              
              <div className="space-y-6 text-muted-foreground">
                <p className="leading-relaxed">
                  Not feeling it? No worries. We offer a <strong className="text-foreground">14-day return policy</strong> on 
                  all unworn items with original tags attached. Simply initiate a return within 14 days of 
                  receiving your order.
                </p>

                <div className="p-6 border border-border bg-card">
                  <h3 className="font-bold uppercase tracking-wider text-foreground mb-4">
                    Return Conditions
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="text-sick">✓</span>
                      Item must be unworn and in original condition
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-sick">✓</span>
                      All original tags must be attached
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-sick">✓</span>
                      Item must be returned in original packaging
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-sick">✓</span>
                      Return must be initiated within 14 days of delivery
                    </li>
                  </ul>
                </div>

                <p className="leading-relaxed">
                  <strong className="text-foreground">Refund Processing:</strong> Once we receive your return, 
                  we'll inspect the item and process your refund within 5-7 business days. Refunds will be 
                  credited to your original payment method.
                </p>

                <p className="leading-relaxed">
                  <strong className="text-foreground">Exchanges:</strong> Want a different size? We recommend 
                  returning your item for a refund and placing a new order to ensure availability.
                </p>
              </div>
            </section>

            {/* International Shipping */}
            <section className="mb-16">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground mb-8">
                Worldwide Shipping
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  We ship SICKVERSE worldwide. International shipping rates are calculated at checkout based 
                  on your location and order weight.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Important:</strong> International orders may be subject 
                  to customs duties and taxes, which are the responsibility of the recipient. These charges 
                  are not included in our shipping fees.
                </p>
                <p className="leading-relaxed">
                  Delivery times for international orders typically range from 7-14 business days, depending 
                  on your location and customs processing.
                </p>
              </div>
            </section>

            {/* Contact */}
            <section className="p-8 border border-sick bg-sick/5">
              <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                Need Help?
              </h2>
              <p className="text-muted-foreground mb-4">
                Questions about your order or return? Our support team is here to help.
              </p>
              <a 
                href="mailto:support@sickverse.com" 
                className="text-sick hover:text-sick-glow transition-colors font-semibold"
              >
                support@sickverse.com
              </a>
            </section>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Shipping;
