import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SEO from '@/components/SEO';

const Terms: React.FC = () => {
  return (
    <>
      <SEO 
        title="Terms of Service"
        description="Read the Sickverse Terms of Service including intellectual property rights, order policies, and limitation of liability."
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
              Terms of Service
            </h1>
            <p className="text-muted-foreground mb-12">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the SICKVERSE website and services, you accept and agree to be bound by 
                  these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  2. Intellectual Property Rights
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  All content on this website, including but not limited to the SICKVERSE brand name, logo, 
                  designs, graphics, photographs, text, and other materials are the exclusive property of 
                  SICKVERSE and are protected by international copyright, trademark, and other intellectual 
                  property laws.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  You may not reproduce, distribute, modify, create derivative works from, publicly display, 
                  or exploit any content from this website without prior written consent from SICKVERSE.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  3. Product Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We strive to provide accurate product descriptions and pricing. However, we do not warrant 
                  that product descriptions, pricing, or other content is accurate, complete, reliable, or 
                  error-free. Colors may vary slightly due to monitor settings.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  4. Orders and Payment
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  All orders are subject to acceptance and availability. We reserve the right to refuse any 
                  order for any reason. Payment must be received in full before order processing begins. 
                  We accept major credit cards, PayPal, and other payment methods as displayed at checkout.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  5. Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To the fullest extent permitted by applicable law, SICKVERSE shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including but not limited 
                  to loss of profits, data, use, or other intangible losses.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall our total liability exceed the amount paid by you for the product or 
                  service that is the subject of the claim.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  6. User Conduct
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree not to use our website for any unlawful purpose or in violation of these terms. 
                  Prohibited activities include attempting to gain unauthorized access, transmitting malware, 
                  or engaging in fraudulent transactions.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  7. Modifications
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately 
                  upon posting to the website. Your continued use constitutes acceptance of modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  8. Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions regarding these Terms of Service, please contact us at legal@sickverse.com
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Terms;
