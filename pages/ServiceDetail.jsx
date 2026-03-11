import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Zap, Shield, Globe } from 'lucide-react';

const serviceData = {
  "web-development": {
    title: "Web Development",
    tagline: "High-performance digital engineering",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    desc: "Our web systems are engineered for Tier-1 performance. We specialize in building complex, data-driven applications that remain responsive under heavy load. Utilizing modern frameworks like React, Next.js, and high-performance Go backends, we ensure your digital presence is robust and future-proof.",
    benefits: ["Sub-second page load speeds", "SEO-optimized architecture", "Cloud-native scalability", "Responsive design across all devices"],
    accent: "#40B4FF"
  },
  "ecommerce": {
    title: "E-commerce",
    tagline: "Global retail ecosystems",
    img: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200",
    desc: "Transform your retail vision into a global powerhouse. We build bespoke e-commerce platforms that integrate seamlessly with international payment gateways, inventory management, and logistics providers. Our focus is on conversion optimization and a frictionless checkout experience.",
    benefits: ["Multi-currency & language support", "Seamless payment integrations", "AI-driven product recommendations", "Advanced analytics dashboard"],
    accent: "#40B4FF"
  },
  "mobile-apps": {
    title: "Mobile Application",
    tagline: "Immersive mobile experiences",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200",
    desc: "In an era of mobile-first consumption, we deliver native and cross-platform applications that offer unparalleled user engagement. Whether iOS or Android, our mobile solutions leverage device-specific capabilities to provide smooth, intuitive experiences.",
    benefits: ["Native-level performance", "Offline functionality", "Push notification ecosystems", "Biometric security integration"],
    accent: "#40B4FF"
  },
  "crm-solutions": {
    title: "CRM Solutions",
    tagline: "Optimize relationship management",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
    desc: "Your customers are your greatest asset. Our custom CRM solutions empower your sales and support teams with real-time data, automated workflows, and predictive insights. Streamline your entire customer journey from lead to loyalty.",
    benefits: ["Automated lead scoring", "Omni-channel communication", "Custom reporting modules", "Legacy data migration"],
    accent: "#40B4FF"
  },
  "erp-systems": {
    title: "ERP Systems",
    tagline: "Centralized enterprise operations",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    desc: "Unify your business operations under a single, intelligent umbrella. Our ERP systems bridge the gap between finance, HR, manufacturing, and supply chain management, reducing operational silos and driving efficiency.",
    benefits: ["Real-time resource tracking", "Automated financial reporting", "Departmental interoperability", "Modular growth design"],
    accent: "#FF9D5C"
  },
  "lms-platforms": {
    title: "LMS Platforms",
    tagline: "The future of corporate learning",
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1200",
    desc: "Enable continuous growth within your organization. We build interactive Learning Management Systems that facilitate skill development, track employee progress, and support diverse media formats for high-impact training.",
    benefits: ["Interactive video learning", "Gamified progress tracking", "Certification automation", "Mobile-ready course delivery"],
    accent: "#FF9D5C"
  },
  "seo-optimization": {
    title: "SEO Optimization",
    tagline: "Dominance in organic search",
    img: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=1200",
    desc: "Visibility is the currency of the digital age. Our data-driven SEO strategies go beyond keywords, focusing on technical integrity, content authority, and user intent to drive high-quality organic traffic to your platform.",
    benefits: ["Technical SEO audits", "Content strategy mapping", "Backlink ecosystem building", "Rank monitoring & reporting"],
    accent: "#FF9D5C"
  },
  "digital-marketing": {
    title: "Digital Marketing",
    tagline: "Strategic brand growth",
    img: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=1200",
    desc: "Expand your reach and drive ROI with calculated digital campaigns. We leverage advanced targeting, creative storytelling, and continuous optimization to ensure your marketing spend delivers measurable business growth.",
    benefits: ["PPC management", "Social media strategy", "Email automation", "Conversion rate optimization"],
    accent: "#FF9D5C"
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = serviceId ? serviceData[serviceId] : null;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [serviceId]);

  if (!service) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl mb-8">Service not found</h2>
        <Link to="/services" className="text-[#FF9D5C] uppercase tracking-widest text-xs">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FCFAF8] min-h-screen">
      {/* Header / Nav Back */}
      <div className="pt-32 pb-8 max-w-7xl mx-auto px-6">
        <Link to="/services" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Services
        </Link>
      </div>

      {/* Hero Section */}
      <section className="pb-16 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <span className="text-[10px] font-regular tracking-[0.2em] uppercase mb-4 block" style={{ color: service.accent }}>
            {service.tagline}
          </span>
          <h1 className="text-4xl md:text-5xl leading-tight text-slate-900 mb-8 tracking-tighter">
            {service.title}
          </h1>
          <p className="text-slate-700 text-lg font-light leading-relaxed mb-10">
            {service.desc}
          </p>
          <div className="flex gap-6">
            <Link to="/contact" className="bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-10 py-4 text-[10px] uppercase tracking-widest hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all font-regular">
              Start a Project
            </Link>
          </div>
        </div>
        <div className="reveal">
          <img 
            src={service.img} 
            alt={service.title} 
            className="rounded-[3rem] shadow-2xl w-full aspect-[4/3] object-cover"
          />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <span className="text-[10px] text-slate-400 font-regular tracking-[0.2em] uppercase mb-3 block">CORE ADVANTAGES</span>
            <h2 className="text-3xl text-slate-900">Why Choose Our {service.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.benefits.map((benefit, i) => (
              <div key={i} className="reveal glass p-8 rounded-[2rem] border border-[#40B4FF] soft-shadow flex flex-col gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FCFAF8] flex items-center justify-center">
                  {i % 2 === 0 ? <Shield size={18} className="text-[#40B4FF]" /> : <Zap size={18} className="text-[#FF9D5C]" />}
                </div>
                <p className="text-slate-800 text-sm font-regular leading-snug">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <h2 className="text-3xl md:text-4xl text-slate-900 mb-8">Let's build your enterprise solution together.</h2>
          <p className="text-slate-600 font-light mb-12 text-lg">
            Our consultants are ready to discuss your unique requirements and design a strategy that drives real impact.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-12 py-5 text-[10px] uppercase tracking-[0.2em] font-regular hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all shadow-lg">
             Schedule a Consultation <Globe size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
