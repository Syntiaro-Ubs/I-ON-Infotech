import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Code, 
  ShoppingCart, 
  Smartphone, 
  Users
} from 'lucide-react';

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const allServices = [
    { icon: <Code size={20} className="text-[#40B4FF]" />, title: "Web Systems", desc: "High-performance applications built on tier-1 tech stacks." },
    { icon: <ShoppingCart size={20} className="text-[#40B4FF]" />, title: "E-commerce", desc: "Global retail solutions with seamless payment ecosystems." },
    { icon: <Smartphone size={20} className="text-[#40B4FF]" />, title: "Mobile Apps", desc: "Immersive iOS and Android experiences for the modern user." },
    { icon: <Users size={20} className="text-[#40B4FF]" />, title: "CRM Systems", desc: "Optimized relationship management to drive sales growth." }
  ];

  return (
    <div className="bg-[#FCFAF8]">
      {/* HERO SECTION WITH BACKGROUND BANNER */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Banner Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/home.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: '50% 70%' }}
          />
          {/* Soft Light Overlay for contrast and brand alignment */}
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-[#FCFAF8]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-20">
          <div className="reveal">
            <span className="inline-block glass px-4 py-1.5 rounded-full text-[10px] text-[#2563EB] font-regular tracking-[0.2em] uppercase mb-8 border border-[#40B4FF]/20">
              PREMIUM IT CONSULTANCY
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tighter text-slate-900 mb-8 max-w-4xl mx-auto font-regular">
              Empowering <span className="text-[#40B4FF]">Digital</span> <br /> 
              Evo<span className="text-[#FF9D5C]">lution</span> with Precision.
            </h1>
            <p className="text-slate-800 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              We craft bespoke technological solutions that transform enterprises. <br className="hidden md:block" /> Experience the synergy of innovation and strategy.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link to="/services" className="w-auto min-w-[200px] bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-10 py-4 text-xs uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular shadow-lg">
                Explore Services
              </Link>
              <Link to="/about" className="w-auto min-w-[200px] bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-10 py-4 text-xs uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular">
                Our Methodology
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT / STATS SECTION */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="reveal">
              <span className="text-[10px] text-slate-400 font-regular tracking-[0.2em] uppercase mb-4 block">OUR IMPACT</span>
              <h2 className="text-4xl text-slate-900 leading-[1.1] tracking-tight font-regular">
                We bridge the gap <br /> between <span className="text-[#40B4FF]">vision</span> and <br /> <span className="text-[#FF9D5C]">reality</span>.
              </h2>
            </div>
            <div className="reveal grid grid-cols-3 gap-8 text-center md:text-left">
              <div>
                <div className="text-4xl text-slate-900 mb-2 font-regular">10+</div>
                <div className="text-[10px] text-slate-500 font-regular uppercase tracking-widest">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl text-slate-900 mb-2 font-regular">500+</div>
                <div className="text-[10px] text-slate-500 font-regular uppercase tracking-widest">Enterprise Clients</div>
              </div>
              <div>
                <div className="text-4xl text-slate-900 mb-2 font-regular">98%</div>
                <div className="text-[10px] text-slate-500 font-regular uppercase tracking-widest">Retention Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE EXPERTISE */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <span className="text-[10px] text-[#40B4FF] font-regular tracking-[0.2em] uppercase mb-4 block">OUR CAPABILITIES</span>
            <h2 className="text-4xl text-slate-900 font-regular">Core Technological Focus</h2>
            <p className="text-slate-700 text-lg font-light mt-4 max-w-xl mx-auto">
              We specialize in building the digital backbone of modern enterprises through focused engineering.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {allServices.map((service, i) => (
              <div key={i} className="reveal glass p-8 rounded-[2.5rem] border border-[#40B4FF] hover:border-[#FF9D5C]/40 hover:shadow-2xl transition-all duration-500 group cursor-default h-full flex flex-col">
                <div className="w-12 h-12 rounded-2xl bg-[#FCFAF8] flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm border border-slate-50">
                  {service.icon}
                </div>
                <h4 className="text-xl text-slate-900 font-regular mb-3">{service.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 reveal">
            <Link to="/services" className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-slate-900 hover:text-[#FF9D5C] transition-colors font-regular group border-b border-slate-200 pb-1">
              View All Services <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </section>
      
      
      {/* JOIN CTA */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-white via-slate-50 to-orange-50/10 rounded-[4rem] p-12 md:p-24 text-center reveal border border-slate-100 shadow-sm">
            <h2 className="text-4xl md:text-5xl text-slate-900 mb-8 leading-[1.1] font-regular tracking-tighter">Join the future of I-ON.</h2>
            <p className="text-slate-700 text-xl mb-12 max-w-xl mx-auto font-light leading-relaxed">
              We are always looking for visionaries to join our team of consultants, engineers, and strategists in Pune.
            </p>
            <Link to="/careers" className="inline-block bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-12 py-5 text-xs uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular shadow-lg">
              View Open Positions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;