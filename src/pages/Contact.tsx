import React, { useState, useEffect } from 'react';
import { Mail, Phone, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-fade-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [submitted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    { icon: <Mail className="h-6 w-6 text-white" />, title: "Email", details: "crownpipsfx@gmail.com", action: "mailto:crownpipsfx@gmail.com", description: "For detailed inquiries" },
    { icon: <Phone className="h-6 w-6 text-white" />, title: "Phone", details: "+91 8270395411", action: "tel:+918270395411", description: "For immediate assistance" },
    { icon: <MessageCircle className="h-6 w-6 text-white" />, title: "WhatsApp", details: "+91 9025519849", action: "https://wa.me/919025519849", description: "For quick support" },
    { icon: <Clock className="h-6 w-6 text-white" />, title: "Support Hours", details: "Mon-Sat: 9am - 8pm", description: "Indian Standard Time (IST)" }
  ];

  const subjects = [ "General Inquiry", "Pine Script Support", "Trading Education", "Technical Issues", "Partnership" ];

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Get In <span className="text-brand-primary">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're here to answer your questions and help you start your trading journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <a 
                key={index} 
                href={info.action}
                target={info.action?.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="animate-fade-up bg-brand-light p-8 rounded-2xl text-center group transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-105" 
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-brand-dark text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300 group-hover:bg-white group-hover:text-brand-primary">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-2 transition-colors duration-300 group-hover:text-white">{info.title}</h3>
                <p className="font-semibold text-brand-primary mb-2 transition-colors duration-300 group-hover:text-white">{info.details}</p>
                <p className="text-brand-secondary transition-colors duration-300 group-hover:text-red-200">{info.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Send Us a Message
            </h2>
            <p className="text-xl text-brand-secondary">
              Have a question or a proposal? Fill out the form below.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-up">
            {submitted ? (
              <div className="text-center py-12 animate-fade-up">
                <CheckCircle className="h-16 w-16 text-brand-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-brand-dark mb-4">Message Sent!</h3>
                <p className="text-brand-secondary mb-6">
                  Thank you for reaching out. We'll get back to you within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-brand-dark text-white px-6 py-3 rounded-full font-semibold hover:bg-black transition-colors duration-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-brand-dark mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-light rounded-lg border-transparent focus:ring-2 focus:ring-brand-primary transition" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-brand-dark mb-2">Email Address *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-light rounded-lg border-transparent focus:ring-2 focus:ring-brand-primary transition" placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-brand-dark mb-2">Subject *</label>
                  <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-light rounded-lg border-transparent focus:ring-2 focus:ring-brand-primary transition">
                    <option value="">Select a subject</option>
                    {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-brand-dark mb-2">Message *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="w-full px-4 py-3 bg-brand-light rounded-lg border-transparent focus:ring-2 focus:ring-brand-primary transition resize-vertical" placeholder="How can we help you today?"></textarea>
                </div>
                <div className="text-center pt-4">
                  <button type="submit" disabled={isSubmitting} className={`bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300 w-full md:w-auto ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;