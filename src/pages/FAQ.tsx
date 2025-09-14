import React, { useState, useEffect } from 'react';
import { HelpCircle, Plus, Minus, ArrowRight } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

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
  }, []);

  const faqCategories = [
    {
      title: "General Questions",
      faqs: [
        { question: "What is Crown Pips?", answer: "Crown Pips is a leading Forex education platform in India, founded by Sham Edward and Saron. We provide comprehensive training, proprietary Pine Script tools, and mentorship to help beginners become successful traders." },
        { question: "Who is this program for?", answer: "Our courses and tools are designed specifically for beginners in India who are serious about learning Forex trading. No prior experience is required, just a commitment to learn." },
        { question: "Is Forex trading legal in India?", answer: "Yes, Forex trading is legal in India for specific currency pairs through SEBI-registered brokers. We strictly educate our students on compliant and legal trading practices within the Indian framework." },
      ]
    },
    {
      title: "Pine Script & Products",
      faqs: [
        { question: "What is the All-in-One Pine Script Indicator?", answer: "It's a powerful tool that combines multiple technical indicators into one script. It simplifies your chart, provides clear buy/sell signals, and includes risk management features to make trading easier for beginners." },
        { question: "How do I install the indicator?", answer: "Installation is simple. After purchase, you'll receive the script code and a step-by-step video guide. You can have it running on your TradingView chart in less than 5 minutes, no coding required." },
        { question: "Do you offer updates?", answer: "Yes, all purchases include lifetime free updates. As we improve the indicator with new features and optimizations, you'll receive them automatically at no extra cost." },
      ]
    },
    {
      title: "Education & Learning",
      faqs: [
        { question: "What topics are covered in your training?", answer: "Our curriculum covers everything a beginner needs: market fundamentals, technical and fundamental analysis, risk management, trading psychology, and practical strategies tailored for Indian markets." },
        { question: "Do you provide ongoing support?", answer: "Absolutely. We believe in long-term partnership. All our students get lifetime access to our community groups for continuous learning, support, and regular market analysis from our team." },
      ]
    }
  ];
  
  const toggleFAQ = (globalIndex: number) => {
    setOpenFAQ(openFAQ === globalIndex ? null : globalIndex);
  };

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <HelpCircle className="h-16 w-16 text-brand-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Frequently Asked <span className="text-brand-primary">Questions</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Find clear answers to common questions about our services, products, and Forex trading.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12 animate-fade-up">
              <h2 className="text-3xl font-black text-brand-dark mb-8 text-center">
                {category.title}
              </h2>
              <div className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 100 + faqIndex;
                  const isOpen = openFAQ === globalIndex;
                  return (
                    <div key={globalIndex} className="bg-brand-light rounded-xl overflow-hidden">
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="w-full text-left p-6 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-between"
                      >
                        <h3 className="text-lg font-semibold text-brand-dark pr-4">{faq.question}</h3>
                        <div className="flex-shrink-0 bg-white rounded-full p-1">
                          {isOpen ? (
                            <Minus className="h-5 w-5 text-brand-primary" />
                          ) : (
                            <Plus className="h-5 w-5 text-brand-primary" />
                          )}
                        </div>
                      </button>
                      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="px-6 pb-6 pt-2">
                          <p className="text-brand-secondary leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Our dedicated support team is ready to assist you with any further inquiries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                Contact Support
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/918270395411"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all duration-300"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;