import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SEO from '@/components/SEO';

const Privacy: React.FC = () => {
  return (
    <>
      <SEO 
        title="Privacy Policy"
        description="Learn how Sickverse collects, uses, and protects your personal data. GDPR and CCPA compliant privacy practices."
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
              Privacy Policy
            </h1>
            <p className="text-muted-foreground mb-12">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  1. Information We Collect
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We collect information you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Name, email address, and contact information</li>
                  <li>Shipping and billing addresses</li>
                  <li>Payment information (processed securely through our payment providers)</li>
                  <li>Order history and preferences</li>
                  <li>Communications with our customer service team</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  2. How We Use Your Information
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Process and fulfill your orders</li>
                  <li>Send order confirmations and shipping updates</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send promotional communications (with your consent)</li>
                  <li>Improve our website and services</li>
                  <li>Detect and prevent fraud</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  3. GDPR Compliance (EU Users)
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you are a resident of the European Economic Area (EEA), you have the following rights:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Right of Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your personal data</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Right to Object:</strong> Object to processing of your personal data</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise these rights, contact us at privacy@sickverse.com
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  4. CCPA Compliance (California Users)
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  California residents have the right to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Know what personal information is collected and how it's used</li>
                  <li>Request deletion of personal information</li>
                  <li>Opt-out of the sale of personal information (we do not sell your data)</li>
                  <li>Non-discrimination for exercising privacy rights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  5. Cookies and Tracking
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar technologies to enhance your browsing experience, analyze site 
                  traffic, and personalize content. You can control cookie preferences through your browser 
                  settings. Essential cookies required for site functionality cannot be disabled.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  6. Data Security
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement industry-standard security measures to protect your personal information, 
                  including SSL encryption, secure payment processing, and regular security audits. However, 
                  no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  7. Data Retention
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes 
                  outlined in this policy, unless a longer retention period is required by law. Order 
                  records are retained for 7 years for tax and legal purposes.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  8. Third-Party Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may share your information with trusted third parties who assist in operating our 
                  website, conducting business, or servicing you. These parties agree to keep information 
                  confidential and are bound by data processing agreements.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                  9. Contact Us
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For privacy-related inquiries or to exercise your rights, contact our Data Protection 
                  Officer at privacy@sickverse.com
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

export default Privacy;
