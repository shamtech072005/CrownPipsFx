import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Users } from 'lucide-react';


const Footer: React.FC = () => {
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Products', path: '/products' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'FAQ', path: '/faq' },
  ];

  const contactInfo = [
    { icon: <Mail className="h-5 w-5 text-brand-primary" />, text: 'crownpipsfx@gmail.com', href: 'mailto:crownpipsfx@gmail.com' },
    { icon: <Phone className="h-5 w-5 text-brand-primary" />, text: '+91 8270395411', href: 'tel:+918270395411' },
    { icon: <Users className="h-5 w-5 text-brand-primary" />, text: 'Join Brotherhood', href: '/community' },
  ];

  const CrownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-brand-primary">
      <path d="M13.73 4a2 2 0 0 0-3.46 0" />
      <path d="m18.38 7.5-3.83 4" />
      <path d="m5.62 7.5 3.83 4" />
      <path d="M12 14.5 8 20l-4-3 4-4.5" />
      <path d="M12 14.5 16 20l4-3-4-4.5" />
    </svg>
  );

  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <CrownIcon />
              <span className="text-2xl font-bold">Crown Pips</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              "The 95% Follow. The 1% Lead."
            </p>
            <p className="text-gray-300 text-sm max-w-md">
              Crown Pips is the forge for traders who refuse to be average. We arm a brotherhood of market predators with the institutional tools and ruthless mindset required to achieve financial sovereignty.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Intel</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-300 hover:text-brand-primary transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Command</h3>
            <ul className="space-y-4">
              {contactInfo.map((item) => (
                <li key={item.text}>
                  <a href={item.href} className="flex items-center space-x-3 text-gray-300 hover:text-brand-primary transition-colors duration-300">
                    {item.icon}
                    <span>{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Crown Pips. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-brand-primary transition-colors duration-300 text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-brand-primary transition-colors duration-300 text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;