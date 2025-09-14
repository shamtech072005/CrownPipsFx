import { Users, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { useEffect } from 'react';

const Community: React.FC = () => {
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

  const communityPlatforms = [
    {
      name: "Exclusive WhatsApp Group",
      icon: <MessageCircle className="h-8 w-8 text-white" />,
      description: "Get daily market analysis, real-time trade ideas, and instant support from our mentors. Perfect for active traders.",
      link: "https://wa.me/918270395411",
      action: "Join WhatsApp"
    },
    {
      name: "Telegram Channel",
      icon: <Users className="h-8 w-8 text-white" />,
      description: "Follow our broadcast channel for market news, educational content, and major announcements from Crown Pips.",
      link: "#", // Replace with your Telegram link
      action: "Join Telegram"
    }
  ];

  const communityBenefits = [
    "Direct access to expert mentors",
    "Real-time trade signals & analysis",
    "Learn from a network of peer traders",
    "Exclusive educational content",
    "24/7 support from the community",
    "Stay updated with market news"
  ];

  const testimonials = [
    { name: "Rajesh K.", location: "Mumbai", text: "The WhatsApp group is a goldmine. The daily analysis has completely changed how I see the market.", avatar: "RK" },
    { name: "Sneha P.", location: "Ahmedabad", text: "Being in this community gave me the confidence to take my first trades. The support is incredible!", avatar: "SP" },
    { name: "Vikram S.", location: "Delhi", text: "I've learned more from the group discussions in a month than I did in a year of self-study.", avatar: "VS" }
  ];

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <Users className="h-16 w-16 text-brand-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Join Our Trading <span className="text-brand-primary">Community</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connect with over 1,500 traders, share strategies, and accelerate your growth with direct support from our experts.
            </p>
          </div>
        </div>
      </section>

      {/* Community Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Connect and Grow
            </h2>
            <p className="text-xl text-brand-secondary max-w-3xl mx-auto">
              Choose your preferred platform and become part of India’s most active trading network.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {communityPlatforms.map((platform, index) => (
              <div key={index} className="animate-fade-up bg-brand-light rounded-2xl shadow-lg overflow-hidden flex flex-col" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="bg-brand-primary p-8 text-white text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 bg-white/10">
                    {platform.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{platform.name}</h3>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <p className="text-brand-secondary mb-6 flex-grow">{platform.description}</p>
                  <a
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-accent transition-all duration-300 flex items-center justify-center group"
                  >
                    {platform.action}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="animate-fade-up">
                    <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6">
                        Why Join Our Community?
                    </h2>
                    <p className="text-xl text-brand-secondary mb-8">
                        Gain an unfair advantage in the markets by surrounding yourself with expert knowledge and peer support.
                    </p>
                    <ul className="space-y-4">
                        {communityBenefits.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                            <div className="flex-shrink-0 bg-brand-primary w-6 h-6 rounded-full flex items-center justify-center mr-4 mt-1">
                                <Check className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-brand-dark font-medium text-lg">{benefit}</span>
                        </li>
                        ))}
                    </ul>
                </div>
                <div className="animate-fade-up lg:order-first">
                    <img src="https://placehold.co/600x500/1A1A1A/DC2626?text=Community+Hub" alt="Community Hub" className="rounded-2xl shadow-xl w-full" />
                </div>
            </div>
        </div>
      </section>
      
      {/* Member Testimonials */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              What Our Members Say
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Real feedback from traders who have grown with us.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="animate-fade-up bg-brand-dark-secondary p-8 rounded-2xl" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="flex items-center mb-6">
                  <div className="bg-brand-primary w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{testimonial.name}</h3>
                    <p className="text-gray-400 text-sm">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-brand-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Join the Conversation?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Take the first step towards smarter trading. Join our free community today and start learning from the best.
            </p>
            <a
              href="https://chat.whatsapp.com/CbqhryOfYK29ylZ6uEbFYm?mode=ems_share_t"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-brand-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 inline-flex items-center group"
            >
              Join Our WhatsApp Group
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;