import React from 'react';
import { FileText } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-light pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <FileText className="h-16 w-16 text-brand-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-black text-brand-dark">
            Terms of Service
          </h1>
          <p className="text-lg text-brand-secondary mt-4">
            Last updated: September 14, 2025
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg prose prose-lg max-w-none">
          <p>
            Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Crown Pips website (the "Service") operated by Crown Pips ("us", "we", or "our").
          </p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service. This Agreement applies to all visitors, users, and others who access or use the Service.
          </p>

          <h2>2. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of Crown Pips and its licensors. The Service is protected by copyright, trademark, and other laws of both India and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Crown Pips.
          </p>

          <h2>3. Disclaimer on Investment Advice</h2>
          <p>
            All content provided by Crown Pips, including our educational materials and Pine Script indicators, is for educational purposes only. It is not intended as financial or investment advice. Trading Forex involves substantial risk and is not suitable for every investor. You should not invest money that you cannot afford to lose.
          </p>

          <h2>4. Purchases and Refunds</h2>
          <p>
            If you wish to purchase any product or service made available through the Service ("Purchase"), you may be asked to supply certain information relevant to your Purchase. All purchases are subject to our Refund Policy. We offer a 30-day money-back guarantee on our digital products.
          </p>
          
          <h2>5. Limitation of Liability</h2>
          <p>
            In no event shall Crown Pips, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>

          <h2>6. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
          </p>

          <h2>7. Changes</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us:
            <br />
            <strong>Crown Pips</strong>
            <br />
            Email: <a href="mailto:crownpipsfx@gmail.com" className="text-brand-primary hover:text-brand-accent">crownpipsfx@gmail.com</a>
            <br />
            Phone: +91 8270395411 / +91 9025519849
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;