import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const grid = [
    { 
      id: "web-development", 
      title: "Web Development", 
      desc: "High-performance web applications built on modern frameworks for maximum scalability and speed.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
      accent: "#40B4FF"
    },
    { 
      id: "ecommerce", 
      title: "E-commerce", 
      desc: "Global retail solutions with seamless payment ecosystems and frictionless checkout experiences.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=600",
      accent: "#40B4FF"
    },
    { 
      id: "mobile-apps", 
      title: "Mobile Application", 
      desc: "Immersive iOS and Android experiences designed to engage users and provide native performance.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600",
      accent: "#40B4FF"
    },
    { 
      id: "crm-solutions", 
      title: "CRM Solutions", 
      desc: "Optimized relationship management platforms to drive sales growth and customer satisfaction.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
      accent: "#40B4FF"
    },
    { 
      id: "erp-systems", 
      title: "ERP Systems", 
      desc: "Centralized enterprise operations that unify finance, HR, and manufacturing processes seamlessly.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
      accent: "#FF9D5C"
    },
    { 
      id: "lms-platforms", 
      title: "LMS Platforms", 
      desc: "Advanced learning management systems for corporate training, certification, and skill development.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600",
      accent: "#FF9D5C"
    },
    { 
      id: "seo-optimization", 
      title: "SEO Optimization", 
      desc: "Data-driven strategies to dominate organic search rankings and improve digital visibility.",
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=600",
      accent: "#FF9D5C"
    },
    { 
      id: "digital-marketing", 
      title: "Digital Marketing", 
      desc: "Strategic brand growth through calculated digital campaigns and high-impact storytelling.",
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=600",
      accent: "#FF9D5C"
    }
  ];

  return (
    <div className="bg-[#FCFAF8]">
      {/* HERO SECTION WITH BACKGROUND BANNER */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/service.png" 
            alt="Services Hero Background" 
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: '50% 70%' }}
          />
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FCFAF8]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-24">
          <div className="reveal">
            <span className="text-[10px] text-[#2563EB] font-regular tracking-[0.2em] uppercase mb-8 inline-block">OUR SOLUTIONS</span>
            <h1 className="text-4xl md:text-6xl leading-[1.1] text-slate-900 mb-8 tracking-tighter font-regular max-w-4xl mx-auto">
              Transforming businesses with <br /> <span className="text-[#40B4FF]">intelligent</span> <span className="text-[#FF9D5C]">solutions</span>.
            </h1>
            <p className="text-slate-800 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              We deliver a comprehensive suite of IT services designed to scale with your enterprise, from custom engineering to strategic digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES GRID */}
      <section className="py-16 px-6 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto text-center mb-20 reveal">
          <span className="text-[10px] text-[#FF9D5C] font-regular tracking-[0.2em] uppercase mb-4 block">OUR FULL STACK</span>
          <h2 className="text-4xl text-slate-900 font-regular">Strategic IT Capabilities</h2>
          <div className="w-12 h-1 bg-[#FF9D5C]/20 mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {grid.map((item, i) => (
            <Link 
              key={i} 
              to={`/services/${item.id}`}
              className="reveal group bg-white overflow-hidden border border-[#40B4FF] soft-shadow hover:-translate-y-3 transition-all duration-500 h-full flex flex-col cursor-pointer"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              
              <div className="p-10 flex flex-col flex-grow relative">
                <h4 className="text-2xl text-slate-900 font-regular mb-4 transition-colors duration-500 group-hover:text-[#40B4FF]">
                  {item.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed font-light mb-10 line-clamp-3">
                  {item.desc}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-slate-900 font-regular">
                    Explore Solution 
                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TAILORED FOR SCALE */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="reveal">
            <h2 className="text-4xl md:text-5xl text-slate-900 mb-10 tracking-tight font-regular">Tailored for <span className="text-[#FF9D5C]">Scale</span></h2>
            <p className="text-slate-800 text-xl leading-relaxed mb-12 font-light max-w-xl">
              Every system we develop is engineered with future growth in mind. We prioritize modularity, performance, and enterprise-grade reliability across our entire service spectrum.
            </p>
            <div className="space-y-6">
              {[
                "Enterprise-grade security standards",
                "24/7 dedicated support teams",
                "Agile development methodology"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-5">
                  <CheckCircle size={20} className="text-emerald-600" />
                  <span className="text-slate-800 text-[13px] font-regular uppercase tracking-[0.2em]">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal relative overflow-hidden shadow-2xl">
            <img 
              src="/assets/digitalNetwork.jpg" 
              alt="Digital Network" 
              className="w-full opacity-90 transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
