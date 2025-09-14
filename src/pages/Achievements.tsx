import { Trophy, Users, TrendingUp, Award, Star, Zap } from 'lucide-react';
import { useEffect } from 'react';

const Achievements: React.FC = () => {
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

  const stats = [
    { icon: <Users className="h-8 w-8 text-white" />, number: "3+", label: "Students Trained" },
    { icon: <TrendingUp className="h-8 w-8 text-white" />, number: "₹250+ day profits", label: "Student Profits" },
    { icon: <Award className="h-8 w-8 text-white" />, number: "80%", label: "Success Rate" },
    { icon: <Star className="h-8 w-8 text-white" />, number: "4.5/5", label: "Student Rating" }
  ];

  const milestones = [
    { year: "2024", title: "Forged in Fire", description: "Our journey began with a catastrophic failure. We lost everything, learning the market's most brutal and valuable lesson.", icon: <Zap /> },
    { year: "2025", title: "The Disciplined Rise", description: "From the ashes, we rebuilt with relentless discipline, mastering institutional strategies and proving our system with a Top 1500 finish in a global competition.", icon: <Trophy /> },
  ];

  const successStories = [
    { name: "Surya B.", location: "Tamil Nadu", before: "Struggling with losses", after: "250+ /day profits ", timeframe: "3 weeks", quote: "Crown Pips taught me the discipline I was missing. Their strategy is straightforward and effective." },
  ];

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <Trophy className="h-16 w-16 text-brand-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Our <span className="text-brand-primary">Achievements</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We measure our success by the success of our students. Explore the milestones that define our journey.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="animate-fade-up bg-brand-primary p-8 rounded-2xl text-center text-white shadow-lg" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="mb-4">{stat.icon}</div>
                <div className="text-4xl font-black">{stat.number}</div>
                <h3 className="text-xl font-semibold text-red-200">{stat.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
              Our Journey of Growth
            </h2>
            <p className="text-xl text-brand-secondary max-w-3xl mx-auto">
              Key milestones that have shaped Crown Pips into a leader in Forex education.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-brand-primary/20 hidden lg:block"></div>

            {milestones.map((milestone, index) => (
              <div key={index} className={`animate-fade-up flex items-center mb-16 lg:mb-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="bg-brand-light p-8 rounded-2xl shadow-lg">
                    <div className="flex items-center mb-4">
                      <span className="bg-brand-primary text-white px-4 py-2 rounded-full font-bold text-lg mr-4">
                        {milestone.year}
                      </span>
                      <h3 className="text-2xl font-bold text-brand-dark">{milestone.title}</h3>
                    </div>
                    <p className="text-brand-secondary">{milestone.description}</p>
                  </div>
                </div>
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-brand-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
                  {milestone.icon}
                </div>
                <div className="w-full lg:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Student <span className="text-brand-primary">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Real transformations from our dedicated community members.
            </p>
          </div>

          {/* Centering logic for success stories */}
          <div className="flex flex-wrap justify-center gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="animate-fade-up bg-brand-dark-secondary p-8 rounded-2xl w-full md:w-1/3 max-w-sm" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="space-y-4 mb-6 text-center">
                    <div className="text-2xl font-bold text-brand-primary">{story.after}</div>
                    <div className="text-gray-400">In {story.timeframe}</div>
                    <div className="text-sm text-gray-500">(From: {story.before})</div>
                </div>
                <blockquote className="text-gray-300 italic border-l-4 border-brand-primary pl-4 mb-6">
                  "{story.quote}"
                </blockquote>
                <div>
                  <p className="font-bold text-white">{story.name}</p>
                  <p className="text-sm text-gray-400">{story.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Become Our Next Success Story
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Your journey to trading mastery starts here. Join a community that is committed to your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="bg-white text-brand-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transform hover:scale-105 transition-all duration-300"
              >
                Get The Indicator
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-primary transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;