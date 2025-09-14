import React from 'react';
import { Shield } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-light pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="h-16 w-16 text-brand-accent mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-black text-brand-dark">
            Privacy Policy
          </h1>
          <p className="text-lg text-brand-secondary mt-4">
            Last updated: September 14, 2025
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg prose prose-lg max-w-none">
          <p>
            Welcome to Crown Pips. We are committed to protecting your privacy and handling your data in an open and transparent manner. This privacy policy sets out how Crown Pips ("we", "us", "our") uses and protects any information that you give us when you use this website.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We may collect the following information:
          </p>
          <ul>
            <li><strong>Personal Identification Information:</strong> Name, email address, phone number, etc., when you fill out a contact form, purchase a product, or join our community.</li>
            <li><strong>Non-Personal Identification Information:</strong> We may collect non-personal information about users whenever they interact with our site, such as browser name, type of computer, and technical information about users' means of connection to our site.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information we collect for various purposes, including to:
          </p>
          <ul>
            <li>Process transactions and deliver products you have purchased.</li>
            <li>Improve customer service and support your needs more efficiently.</li>
            <li>Personalize your experience and understand how our users as a group use the services and resources provided on our site.</li>
            <li>Send periodic emails regarding your order or other products and services.</li>
          </ul>

          <h2>3. How We Protect Your Information</h2>
          <p>
            We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our site.
          </p>

          <h2>4. Sharing Your Personal Information</h2>
          <p>
            We do not sell, trade, or rent users' personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers for the purposes outlined above.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. If you wish to exercise these rights, please contact us at <a href="mailto:crownpipsfx@gmail.com">crownpipsfx@gmail.com</a>.
          </p>

          <h2>6. Changes to This Privacy Policy</h2>
          <p>
            Crown Pips has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the top of this page. We encourage users to frequently check this page for any changes to stay informed about how we are helping to protect the personal information we collect.
          </p>

          <h2>7. Contacting Us</h2>
          <p>
            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
            <br />
            <strong>Crown Pips</strong>
            <br />
            Email: <a href="mailto:crownpipsfx@gmail.com">crownpipsfx@gmail.com</a>
            <br />
            Phone: +91 8270395411 / +91 9025519849
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
