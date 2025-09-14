import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../public/images/logo.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/achievements', label: 'Achievements' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 h-20 transition-all duration-300 ${
      scrolled ? 'bg-brand-dark/95 backdrop-blur-sm shadow-lg' : 'bg-brand-dark/80 backdrop-blur-sm'
    }`}>
      {/* Logo positioned at the top-left corner */}
      <Link to="/" className="absolute top-0 left-4 h-20 flex items-center">
        <img 
          src={logo} 
          alt="Crown Pips Logo" 
          className="h-16 w-auto transition-transform duration-300 hover:scale-105 logo-clipped"
        />
      </Link>
      
      {/* Navigation links positioned at the top-right corner */}
      <div className="absolute top-0 right-4 h-20 flex items-center">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-white hover:text-brand-primary transition-colors duration-300 font-medium relative group ${
                location.pathname === item.path ? 'text-brand-primary' : ''
              }`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300 ${location.pathname === item.path ? 'w-full' : ''}`}></span>
            </Link>
          ))}
          <Link
            to="/community"
            className="bg-brand-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-accent transform hover:scale-105 transition-all duration-300"
          >
            Join Community
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-brand-primary transition-colors duration-300"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 fixed top-20 left-0 w-full ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      } bg-brand-dark/95 backdrop-blur-sm overflow-hidden`}>
        <div className="px-4 py-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`block text-white hover:text-brand-primary transition-colors duration-300 font-medium ${
                location.pathname === item.path ? 'text-brand-primary' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/community"
            onClick={() => setIsOpen(false)}
            className="inline-block bg-brand-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-accent transition-all duration-300"
          >
            Join Community
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;