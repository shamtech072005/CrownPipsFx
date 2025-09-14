import { Link } from 'react-router-dom';
import { ShieldCheck, BarChart, Users, Zap, Star, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';
import bgVedio from '../public/vedios/CROWN PIPS.mp4';
import productImg from '../public/images/Product.png';
// Video background component
const VideoBackground: React.FC = () => (
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
    <video
      autoPlay
      muted
      playsInline
      className="w-full h-full object-cover"
      poster="https://placehold.co/1920x1080/0D0D0D/DC2626?text=Loading..."
    >
      {/* New free source video from Mixkit */}
      <source src={bgVedio} type="video/mp4" />
    </video>
    <div className="absolute top-0 left-0 w-full h-full bg-brand-dark/80"></div>
  </div>
);

// Hero Section
const HeroSection: React.FC = () => (
  <section className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden">
    <VideoBackground />
    <div className="relative z-10 max-w-4xl mx-auto px-4 animate-fade-up">
      <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
        Master the Forex Markets with <span className="text-brand-primary">Proven Strategies</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-300 mb-10">
        This community is for men, not for boys chasing distractions. We are aggressive traders focused on one mission: achieving financial freedom and escaping the matrix. No excuses. No apologies.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/products"
          className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300"
        >
          Start Learning Today
        </Link>
        <Link
          to="/community"
          className="border-2 border-brand-primary text-brand-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-primary hover:text-white transition-all duration-300"
        >
          Join Our Community
        </Link>
      </div>
    </div>
  </section>
);

// Stats Section
const StatsSection: React.FC = () => {
    const stats = [
        { icon: <Users className="h-10 w-10 text-brand-primary" />, number: '3+', label: 'Students Trained' },
        { icon: <BarChart className="h-10 w-10 text-brand-primary" />, number: '80%', label: 'Success Rate' },
        { icon: <Star className="h-10 w-10 text-brand-primary" />, number: '4.5/5', label: 'Average Rating' },
        { icon: <TrendingUp className="h-10 w-10 text-brand-primary" />, number: '₹250+ / day', label: 'Student Profits' },
    ];
    return (
        <section className="py-20 bg-brand-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                            <div className="bg-white p-6 rounded-xl shadow-md">
                                {stat.icon}
                                <div className="text-3xl font-black text-brand-dark mt-2">{stat.number}</div>
                                <p className="text-brand-secondary font-semibold">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


// Services Section
const ServicesSection: React.FC = () => {
    const services = [
        { icon: <ShieldCheck className="h-8 w-8 text-white" />, title: 'Trusted Mentorship', description: 'Learn directly from successful traders with real-world experience and a passion for teaching.' },
        { icon: <Zap className="h-8 w-8 text-white" />, title: 'Powerful Pine Script', description: 'Access our all-in-one indicator to simplify your analysis and identify high-probability trades.' },
        { icon: <Users className="h-8 w-8 text-white" />, title: 'Supportive Community', description: 'Join a network of fellow traders to share insights, ask questions, and grow together.' },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 animate-fade-up">
                    <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">Why Choose Crown Pips?</h2>
                    <p className="text-xl text-brand-secondary max-w-3xl mx-auto">We don't build traders, we build predators. We provide a lethal ecosystem of advanced tools and ruthless strategy designed for one purpose: to conquer the Forex market.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-brand-light p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                             <div className="bg-brand-primary text-white w-16 h-16 rounded-full flex items-center justify-center mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-brand-dark mb-4">{service.title}</h3>
                            <p className="text-brand-secondary">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Featured Product Section
const FeaturedProductSection: React.FC = () => (
    <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="animate-fade-up">
                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Our <span className="text-brand-primary">All-in-One</span> Pine Script Indicator
                    </h2>
                    <p className="text-lg text-gray-300 mb-6">
                        Simplify your trading with a single, powerful tool. Our indicator combines multiple analysis techniques to give you clear, actionable buy and sell signals.
                    </p>
                    <ul className="space-y-3 mb-8 text-gray-300">
                        <li className="flex items-center"><ShieldCheck className="h-5 w-5 text-brand-primary mr-3" /> Beginner-Friendly & Easy to Install</li>
                        <li className="flex items-center"><Zap className="h-5 w-5 text-brand-primary mr-3" /> Real-Time Trend & Momentum Signals</li>
                        <li className="flex items-center"><TrendingUp className="h-5 w-5 text-brand-primary mr-3" /> Lifetime Access & Free Updates</li>
                    </ul>
                    <div className="flex items-center space-x-6">
                        <span className="text-4xl font-bold">₹499</span>
                        <Link to="/products" className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-accent transition-colors duration-300">
                            Learn More
                        </Link>
                    </div>
                </div>
                <div className="animate-fade-up" style={{animationDelay: '200ms'}}>
                    <div className="bg-brand-dark-secondary rounded-2xl p-4 shadow-2xl">
                        <img src={productImg} alt="Pine Script Indicator" className="rounded-xl w-full" />
                    </div>
                </div>
            </div>
        </div>
    </section>
);


// Testimonials Section
const TestimonialsSection: React.FC = () => {
    const testimonials = [
        { name: 'Rajesh K.', location: 'Mumbai', text: 'The mentorship here is top-notch. I went from losing money to being consistently profitable in just 3 months. Highly recommended for beginners!' },
        { name: 'Priya S.', location: 'Bengaluru', text: 'Crown Pips\' Pine Script indicator is a game-changer. It has simplified my analysis and improved my win rate significantly. Best ₹499 ever spent.' },
        { name: 'Amit G.', location: 'Delhi', text: 'The community is incredibly supportive. Whenever I have a doubt, there are experienced traders ready to help. It feels like a trading family.' },
    ];
    return (
        <section className="py-20 bg-brand-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 animate-fade-up">
                    <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">What Our Traders Say</h2>
                    <p className="text-xl text-brand-secondary max-w-3xl mx-auto">Real stories from traders who transformed their journey with us.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-lg animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
                            <div className="flex items-center mb-4">
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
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
    );
};

// Call to Action Section
const CTASection: React.FC = () => (
    <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-up">
                <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6">
                    Ready to Start Your Forex Journey Today?
                </h2>
                <p className="text-xl text-brand-secondary mb-8">
                    Stop guessing and start trading with a proven strategy. Join Crown Pips and take the first step towards achieving your financial goals.
                </p>
                <Link
                    to="/contact"
                    className="bg-brand-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-accent transform hover:scale-105 transition-all duration-300 inline-block"
                >
                    Contact Us Now
                </Link>
            </div>
        </div>
    </section>
);


const Home: React.FC = () => {
    useEffect(() => {
        const observers = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-up');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = document.querySelectorAll('.animate-fade-up');
        elements.forEach((el) => observers.observe(el));

        return () => observers.disconnect();
    }, []);

    return (
        <div className="bg-brand-light">
            <HeroSection />
            <StatsSection />
            <ServicesSection />
            <FeaturedProductSection />
            <TestimonialsSection />
            <CTASection />
        </div>
    );
};

export default Home;