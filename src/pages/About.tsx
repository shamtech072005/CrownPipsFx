import React, { useEffect } from 'react';
import { Crown, Target, Eye, Heart } from 'lucide-react';

const About: React.FC = () => {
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

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <Crown className="h-16 w-16 text-brand-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              ABOUT <span className="text-brand-primary">CROWN PIPS</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              "We took the crown — now we guide you to earn yours."
            </p>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Meet The Founders
            </h2>
            <p className="text-xl text-brand-secondary max-w-3xl mx-auto">
              From market victims to market victors, our journey defines our mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Sham Edward */}
            <div className="animate-fade-up bg-brand-light rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
               <img src="https://placehold.co/128x128/DC2626/FFFFFF?text=SE" alt="Sham Edward" className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-brand-primary"/>
              <h3 className="text-3xl font-bold text-brand-dark mb-2">Sham Edward</h3>
              <p className="text-brand-primary font-semibold text-lg mb-4">Founder & Chief Strategist</p>
              <p className="text-brand-secondary">
                A market strategist forged in the fires of catastrophic loss. Sham architects the core trading methodologies at Crown Pips, focusing on the ruthless discipline and institutional tactics required to conquer the markets.
              </p>
            </div>

            {/* Saron */}
            <div className="animate-fade-up bg-brand-light rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300" style={{ animationDelay: '150ms' }}>
              <img src="https://placehold.co/128x128/F87171/FFFFFF?text=SA" alt="Saron" className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-brand-accent"/>
              <h3 className="text-3xl font-bold text-brand-dark mb-2">Saron</h3>
              <p className="text-brand-accent font-semibold text-lg mb-4">Founder & Lead Developer</p>
              <p className="text-brand-secondary">
                The architect behind our technological edge. Saron specializes in Pine Script, engineering the proprietary indicators that give our community a clear, decisive advantage by simplifying complex market data into actionable intelligence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-up">
                <h2 className="text-4xl md:text-5xl font-black mb-4">
                  <span className="text-brand-primary">Our</span> Story
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Forged in Failure. Proven in Battle.
                </p>
            </div>
            <div className="bg-brand-dark-secondary p-8 md:p-12 rounded-2xl shadow-2xl animate-fade-up prose prose-xl prose-invert max-w-4xl mx-auto text-left">
                <p className="lead">
                    Every empire is built on the ruins of a past failure. Ours began with <strong className="text-brand-primary">total annihilation</strong> in a college dorm room. We started with nothing but ambition, and the market, in its brutal wisdom, left us with less than zero. For most, this is the end. For us, it was an <strong className="text-brand-primary">initiation</strong>.
                </p>
                <p>
                    That catastrophic loss became the catalyst for a relentless obsession. We didn't just want to recover; we wanted to <strong className="text-brand-primary">conquer the system</strong> that broke us. We spent countless nights reverse-engineering the strategies of the 1%—mastering the institutional arts of <strong className="text-brand-primary">Order Blocks, Fair Value Gaps (FVG), and precision market structure</strong>. This was no longer trading; it was the engineering of a weapon.
                </p>
                <p>
                    An idea is worthless without proof. Our strategy was not born from hope, but forged through a grueling, two-stage validation:
                </p>
                <ul>
                    <li><strong className="text-brand-primary">Six months of ruthless backtesting</strong>, ensuring our edge was a statistical certainty.</li>
                    <li><strong className="text-brand-primary">Three months of disciplined live execution</strong>, proving our mastery under real-world pressure.</li>
                </ul>
                <p>
                    The result? A <strong className="text-brand-primary">Top 1500 finish out of 50,000+ traders</strong> in the Funding Pips competition. This is more than a story. It’s a testament that your greatest failure can become your most powerful weapon. We walked the path from zero to victory. Now, we show you the way.
                </p>
            </div>
        </div>
    </section>

      {/* Mission, Vision & Values */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark">Our Guiding Principles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="animate-fade-up text-center p-6">
              <div className="bg-brand-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">Our Mission</h3>
              <p className="text-brand-secondary">
                To arm traders with the lethal strategies, institutional mindset, and unwavering discipline required to achieve financial sovereignty.
              </p>
            </div>
            <div className="animate-fade-up text-center p-6" style={{ animationDelay: '150ms' }}>
              <div className="bg-brand-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">Our Vision</h3>
              <p className="text-brand-secondary">
                To be the most elite and effective trading education platform, recognized for forging a new generation of market predators who operate at the highest level.
              </p>
            </div>
            <div className="animate-fade-up text-center p-6" style={{ animationDelay: '300ms' }}>
              <div className="bg-brand-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">Our Values</h3>
              <p className="text-brand-secondary">
                We are defined by <strong className="text-brand-dark">Discipline</strong>, radical <strong className="text-brand-dark">Transparency</strong> in our results, relentless <strong className="text-brand-dark">Growth</strong>, and unwavering <strong className="text-brand-dark">Loyalty</strong> to our community.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6">
              Ready to Take Your <span className="text-brand-primary">Crown?</span>
            </h2>
            <p className="text-xl text-brand-secondary mb-8">
              The path to your empire starts now. Join a brotherhood of winners committed to excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300"
              >
                Explore The Tools
              </a>
              <a
                href="/community"
                className="bg-brand-dark-secondary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-black transform hover:scale-105 transition-all duration-300"
              >
                Join The Brotherhood
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;