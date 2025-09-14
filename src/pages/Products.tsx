import { Check, Star, TrendingUp, Shield, Zap, Download, Plus, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const Products: React.FC = () => {
  const [selectedFAQ, setSelectedFAQ] = useState<number | null>(0);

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

  const features = [
    { icon: <TrendingUp className="h-6 w-6 text-white" />, title: "Multi-Timeframe Analysis", description: "Analyze trends across multiple timeframes simultaneously." },
    { icon: <Zap className="h-6 w-6 text-white" />, title: "Real-Time Signals", description: "Get instant buy/sell signals based on market conditions." },
    { icon: <Shield className="h-6 w-6 text-white" />, title: "Built-in Risk Management", description: "Automated position sizing and stop-loss calculations." },
    { icon: <Star className="h-6 w-6 text-white" />, title: "Key Level Detection", description: "Automatic identification of critical support & resistance zones." },
    { icon: <Download className="h-6 w-6 text-white" />, title: "Simple Installation", description: "Easy copy-paste setup with our detailed video guides." },
    { icon: <Check className="h-6 w-6 text-white" />, title: "Lifetime Updates", description: "Receive all future improvements and new features for free." }
  ];

  const faqs = [
    { question: "What is Pine Script?", answer: "Pine Script is TradingView's language for creating custom indicators. Our product is a pre-built, all-in-one script that combines multiple powerful tools, saving you time and complexity." },
    { question: "How do I install the indicator?", answer: "It's simple! After purchase, you get a video tutorial and text guide. You just copy our script into TradingView's Pine Editor, and it's ready to use in under 5 minutes." },
    { question: "Do I need coding knowledge?", answer: "Absolutely not. Our indicator is designed to be plug-and-play. No coding is required from your side. We handle all the technical details." },
    { question: "What is your refund policy?", answer: "We offer a 30-day, no-questions-asked money-back guarantee. If you're not satisfied for any reason, contact us for a full refund." },
    { question: "Is there ongoing customer support?", answer: "Yes! Your purchase includes access to our priority support via WhatsApp, email, and our exclusive community channels. We're here to help you succeed." },
  ];

  const testimonials = [
    { name: "Anjali R.", location: "Pune", text: "This indicator changed my trading. It's like having a professional analyst guide you. Consistent profits for the first time!", rating: 5 },
    { name: "Vikram S.", location: "Hyderabad", text: "The best trading tool I've ever purchased. The signals are incredibly accurate. Paid for itself in the first two trades.", rating: 5 },
    { name: "Suresh M.", location: "Chennai", text: "As a beginner, this was a lifesaver. It removed all the guesswork and helped me trade with confidence. The support from the team is also amazing.", rating: 5 }
  ];
  
  const handlePurchase = () => {
    alert("Redirecting to secure payment gateway... (This is a demo)");
  };

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <h1 className="text-4xl md:text-6xl font-black mb-6">
                The All-in-One
                <span className="block text-brand-primary">Pine Script Indicator</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Stop the analysis paralysis. Our comprehensive indicator combines multiple proven strategies into one tool, giving you clear, actionable trade signals.
              </p>
              <div className="flex items-center mb-8">
                <span className="text-5xl font-black text-brand-primary">₹499</span>
                <div className="ml-6">
                  <span className="text-2xl line-through text-gray-500">₹999</span>
                  <span className="bg-brand-primary text-white px-3 py-1 rounded-full ml-3 font-bold text-sm">50% OFF</span>
                </div>
              </div>
              <button
                onClick={handlePurchase}
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300 flex items-center group"
              >
                Get Instant Access
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="animate-fade-up" style={{animationDelay: '150ms'}}>
              <div className="bg-brand-dark-secondary p-6 rounded-2xl shadow-2xl">
                 <img src="https://placehold.co/600x400/1A1A1A/DC2626?text=Indicator+UI" alt="Pine Script Indicator" className="rounded-xl w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Powerful Features, Simplified
            </h2>
            <p className="text-xl text-brand-secondary max-w-3xl mx-auto">
              Everything a beginner needs for confident trading, built into one intelligent indicator.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="animate-fade-up bg-brand-light p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="bg-brand-primary text-white w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-4">{feature.title}</h3>
                <p className="text-brand-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Trader Success Stories
            </h2>
            <p className="text-xl text-brand-secondary max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our users are saying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="animate-fade-up bg-white p-8 rounded-2xl shadow-lg" style={{ animationDelay: `${index * 150}ms` }}>
                 <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                </div>
                <p className="text-brand-secondary mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-brand-dark">{testimonial.name}</p>
                  <p className="text-sm text-brand-secondary">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="animate-fade-up bg-brand-light rounded-xl overflow-hidden" style={{ animationDelay: `${index * 100}ms` }}>
                <button
                  onClick={() => setSelectedFAQ(selectedFAQ === index ? null : index)}
                  className="w-full text-left p-6 hover:bg-gray-200 transition-colors duration-200 flex items-center justify-between"
                >
                  <h3 className="text-lg font-semibold text-brand-dark">{faq.question}</h3>
                  <div className={`transform transition-transform duration-300 ${selectedFAQ === index ? 'rotate-45' : ''}`}>
                    <Plus className="h-6 w-6 text-brand-primary" />
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${selectedFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-6 pb-6 pt-2">
                        <p className="text-brand-secondary leading-relaxed">{faq.answer}</p>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-brand-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Stop Guessing, Start Trading with Confidence
            </h2>
            <p className="text-xl mb-8 text-red-200">
              Get our All-in-One Pine Script Indicator today for a one-time payment of just ₹499.
            </p>
            <button
              onClick={handlePurchase}
              className="bg-white text-brand-primary px-10 py-4 rounded-full font-bold text-xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-300"
            >
              Buy Now & Get Instant Access
            </button>
            <p className="text-sm mt-4 text-red-300">
              Secure Payment • 30-Day Money-Back Guarantee • Lifetime Updates
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;