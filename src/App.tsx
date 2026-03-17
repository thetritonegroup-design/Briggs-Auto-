import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  ShieldCheck, 
  Clock, 
  Award, 
  ChevronRight, 
  PhoneCall, 
  CheckCircle2, 
  Settings, 
  BatteryCharging, 
  Car, 
  Gauge,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue rounded flex items-center justify-center text-white">
            <Wrench size={24} />
          </div>
          <div>
            <h1 className={`font-bold text-xl tracking-tight leading-none ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              Briggs Auto Services
            </h1>
            <p className={`text-[10px] uppercase tracking-wider font-medium mt-1 ${isScrolled ? 'text-slate-500' : 'text-slate-300'}`}>
              Friendly Personal Service
            </p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['Services', 'About Us', 'Testimonials', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium transition-colors hover:opacity-70 ${
                isScrolled ? 'text-slate-600 hover:text-brand-blue' : 'text-slate-200 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href="tel:033320140" 
            className={`text-sm font-semibold flex items-center gap-2 ${
              isScrolled ? 'text-slate-900' : 'text-white'
            }`}
          >
            <PhoneCall size={16} />
            03 332 0140
          </a>
          <button className="bg-brand-blue hover:bg-brand-light text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all shadow-lg shadow-brand-blue/20">
            Book Service
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden">
          {['Services', 'About Us', 'Testimonials', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-base font-medium text-slate-800 py-2 border-b border-slate-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <a href="tel:033320140" className="flex items-center justify-center gap-2 text-slate-900 font-semibold py-3 bg-slate-100 rounded-md">
              <PhoneCall size={18} />
              03 332 0140
            </a>
            <button className="bg-brand-blue text-white py-3 rounded-md font-semibold">
              Book Service
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-950">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <div className="absolute inset-0 lg:left-1/4">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=3566&auto=format&fit=crop" 
            alt="Premium Vehicle" 
            className="w-full h-full object-cover object-center opacity-40 lg:opacity-70"
            referrerPolicy="no-referrer"
          />
          {/* Gradient overlays for readability and cinematic feel */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/80"></div>
          <div className="absolute inset-0 bg-gradient-to-l from-slate-950/20 to-transparent"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-medium text-slate-200 uppercase tracking-wider">Accepting New Bookings</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6 text-balance">
            Premium Auto Care <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-brand-light">You Can Trust.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
            Trusted personalised auto services in Christchurch.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-md font-semibold text-lg transition-all flex items-center justify-center gap-2 group">
              Book a Service
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm px-8 py-4 rounded-md font-semibold text-lg transition-all flex items-center justify-center gap-2">
              <PhoneCall size={20} />
              03 332 0140
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" /> WOF Inspections
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" /> MTA Assured
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" /> All Makes & Models
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ValueProps = () => {
  const values = [
    {
      icon: <ShieldCheck size={24} />,
      title: "Honest & Transparent",
      desc: "No hidden fees or surprise bills. We explain exactly what your vehicle needs before we start work."
    },
    {
      icon: <Wrench size={24} />,
      title: "Expert Diagnostics",
      desc: "State-of-the-art diagnostic tools paired with decades of mechanical expertise to find the root cause quickly."
    },
    {
      icon: <Clock size={24} />,
      title: "Fast Turnaround",
      desc: "We respect your time. Efficient servicing and repairs to get you back on the road safely and promptly."
    },
    {
      icon: <Award size={24} />,
      title: "Qualified Technicians",
      desc: "Our team consists of fully trained, experienced mechanics who take pride in premium workmanship."
    }
  ];

  return (
    <section id="about-us" className="py-24 bg-slate-50 relative border-b border-slate-200">
      {/* Dotted Grid Background for technical feel */}
      <div className="absolute inset-0 bg-dot-slate-200 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Why choose Briggs Auto Services?
          </h2>
          <p className="text-slate-600 text-lg">
            We combine modern diagnostic technology with old-fashioned honest service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                {val.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{val.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Settings />, title: "General Servicing", desc: "Comprehensive logbook and general servicing to maintain vehicle health and warranty." },
    { icon: <CheckCircle2 />, title: "WOF Inspections", desc: "Thorough Warrant of Fitness inspections to ensure your vehicle is safe and road-legal." },
    { icon: <Car />, title: "Brakes & Suspension", desc: "Expert repair and replacement of brake pads, rotors, shocks, and suspension components." },
    { icon: <Gauge />, title: "Engine Diagnostics", desc: "Advanced computer diagnostics to identify and resolve engine warning lights and running issues." },
    { icon: <BatteryCharging />, title: "Batteries & Electrical", desc: "Battery testing, replacement, and auto-electrical fault finding and repairs." },
    { icon: <Wrench />, title: "Mechanical Repairs", desc: "From cambelts to clutches, we handle all major and minor mechanical repairs." },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Comprehensive Workshop Capabilities
            </h2>
            <p className="text-slate-600 text-lg">
              From routine maintenance to complex mechanical repairs, our fully-equipped workshop handles it all with precision.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-dark transition-colors">
            View all services <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service, idx) => (
            <div key={idx} className="flex gap-5 group cursor-pointer">
              <div className="flex-shrink-0 mt-1 text-slate-400 group-hover:text-brand-blue transition-colors">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="mt-12 md:hidden flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-dark transition-colors">
          View all services <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "Local Resident",
      rating: 5,
      text: "Absolutely fantastic service. They explained exactly what was wrong with my brakes without using confusing jargon, and the final bill was exactly what they quoted. Highly recommend Briggs Auto."
    },
    {
      name: "Mark Thompson",
      role: "Fleet Manager",
      rating: 5,
      text: "We use Briggs for all our company vehicles. They are incredibly reliable, fast, and their attention to detail is second to none. It's rare to find a mechanic you can trust this completely."
    },
    {
      name: "David Chen",
      role: "Car Enthusiast",
      rating: 5,
      text: "I'm very particular about who touches my car. The team here treats every vehicle like their own. Clean workshop, professional staff, and top-tier mechanical knowledge."
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider mb-4">
            Trusted by Locals
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Don't just take our word for it.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-200 ${idx === 1 ? 'md:-translate-y-4' : ''}`}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8">"{review.text}"</p>
              <div>
                <p className="font-semibold text-slate-900">{review.name}</p>
                <p className="text-sm text-slate-500">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FooterCTA = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/20 to-transparent blur-3xl transform translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-brand-blue/20 to-transparent blur-3xl transform -translate-x-1/4"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Ready to get back on the road?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Book your service today or call us for a free, no-obligation quote. Experience the difference of a premium local workshop.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-white text-brand-dark hover:bg-slate-100 px-8 py-4 rounded-md font-semibold text-lg transition-all shadow-xl shadow-black/20">
            Book an Appointment
          </button>
          <a href="tel:033320140" className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white border border-white/20 px-8 py-4 rounded-md font-semibold text-lg transition-all flex items-center justify-center gap-2">
            <PhoneCall size={20} />
            03 332 0140
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center text-white">
                <Wrench size={18} />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Briggs Auto Services
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Your trusted local automotive workshop providing premium servicing, diagnostics, and repairs with honest, transparent communication.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">General Servicing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">WOF Inspections</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Brakes & Suspension</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Diagnostics</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <PhoneCall size={16} /> 03 332 0140
              </li>
              <li>123 Workshop Lane, City</li>
              <li>Mon - Fri: 8:00am - 5:00pm</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Briggs Auto Services Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <Services />
        <Testimonials />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}
