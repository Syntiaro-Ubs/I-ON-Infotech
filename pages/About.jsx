import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye } from 'lucide-react';

const About = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#FCFAF8]">
      {/* HERO SECTION WITH BACKGROUND BANNER */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/about.png" 
            alt="About Hero Background" 
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: '50% 70%' }}
          />
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FCFAF8]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-24">
          <div className="reveal">
            <span className="text-[10px] text-[#2563EB] font-regular tracking-[0.2em] uppercase mb-8 inline-block">WHO WE ARE</span>
            <h1 className="text-4xl md:text-6xl leading-[1.1] text-slate-900 mb-8 tracking-tighter font-regular max-w-4xl mx-auto">
              Architects of the <span className="text-[#40B4FF]">Digital</span> Future.
            </h1>
            <p className="text-slate-800 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              We are a collective of thinkers, builders, and dreamers committed to transforming complex business challenges into elegant technological solutions.
            </p>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-12 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { val: "10+", label: "Years of Experience" },
            { val: "250+", label: "Expert Personnel" },
            { val: "50+", label: "Enterprise Clients" },
            { val: "98%", label: "Retention Rate" }
          ].map((stat, i) => (
            <div key={i} className="reveal">
              <div className="text-4xl text-slate-900 mb-2 font-regular">{stat.val}</div>
              <div className="text-[10px] text-slate-500 font-regular uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION VISION */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="reveal glass bg-white p-14 rounded-[4rem] border border-[#40B4FF] soft-shadow">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-10">
              <Target size={28} className="text-[#40B4FF]" strokeWidth={1.5} />
            </div>
            <h3 className="text-3xl text-slate-900 font-regular mb-6">Our Mission</h3>
            <p className="text-slate-800 leading-relaxed font-light text-lg">
              To empower organizations with robust, scalable, and intelligent software engineering that builds lasting competitive advantages in a rapidly evolving digital landscape.
            </p>
          </div>
          <div className="reveal glass bg-white p-14 rounded-[4rem] border border-[#40B4FF] soft-shadow">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-10">
              <Eye size={28} className="text-[#FF9D5C]" strokeWidth={1.5} />
            </div>
            <h3 className="text-3xl text-slate-900 font-regular mb-6">Our Vision</h3>
            <p className="text-slate-800 leading-relaxed font-light text-lg">
              To be the global benchmark for IT consultancy, recognized for our integrity, innovation, and the high-standard of value we create for our partners and society at large.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION DETAILED */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="reveal">
              <span className="text-[10px] text-[#40B4FF] font-regular tracking-[0.2em] uppercase mb-4 block">OUR MISSION</span>
              <h2 className="text-4xl md:text-5xl text-slate-900 font-regular mb-8 leading-tight">
                Empowering Digital <span className="text-[#40B4FF]">Transformation</span>
              </h2>
              <p className="text-slate-700 text-lg font-light leading-relaxed mb-6">
                At I-ON Infotech, our mission is to empower organizations with cutting-edge technology solutions that drive meaningful business outcomes. We believe in creating software that doesn't just meet requirements but exceeds expectations.
              </p>
              <p className="text-slate-700 text-lg font-light leading-relaxed mb-6">
                Through our commitment to excellence, we deliver robust, scalable, and intelligent engineering solutions that provide our clients with lasting competitive advantages in an ever-evolving digital landscape.
              </p>
              <p className="text-slate-700 text-lg font-light leading-relaxed">
                We focus on understanding your unique challenges and crafting bespoke solutions that align with your strategic goals, ensuring sustainable growth and innovation.
              </p>
            </div>
            <div className="reveal">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Mission" 
                className="w-full shadow-2xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Vision" 
                className="w-full shadow-2xl"
              />
            </div>
            <div className="reveal order-1 lg:order-2">
              <span className="text-[10px] text-[#FF9D5C] font-regular tracking-[0.2em] uppercase mb-4 block">OUR VISION</span>
              <h2 className="text-4xl md:text-5xl text-slate-900 font-regular mb-8 leading-tight">
                Setting the Global <span className="text-[#FF9D5C]">Benchmark</span>
              </h2>
              <p className="text-slate-700 text-lg font-light leading-relaxed mb-6">
                Our vision is to become the global benchmark for IT consultancy, recognized worldwide for our unwavering commitment to integrity, innovation, and exceptional value creation.
              </p>
              <p className="text-slate-700 text-lg font-light leading-relaxed mb-6">
                We aspire to be the trusted partner of choice for organizations seeking transformative digital solutions. By consistently delivering high-standard services, we aim to shape the future of technology consulting.
              </p>
              <p className="text-slate-700 text-lg font-light leading-relaxed">
                Through our work, we strive to create positive impact not just for our clients and partners, but for society at large, contributing to a more connected and efficient digital world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* READY CTA */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-white via-slate-50 to-blue-50/10 rounded-[3rem] p-12 md:p-16 text-center reveal border border-slate-100 shadow-sm">
            <h2 className="text-3xl md:text-4xl text-slate-900 mb-6 leading-tight font-regular">Ready to build the future?</h2>
            <p className="text-slate-700 text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Whether you need a strategic partner for your next big project or you're looking to join our team, we're here for you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to="/contact" className="w-auto min-w-[180px] bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-10 py-4 text-xs uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular shadow-lg">
                Contact Sales
              </Link>
              <Link to="/services" className="w-auto min-w-[180px] bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-10 py-4 text-xs uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;