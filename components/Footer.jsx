import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-100/80 border-t border-slate-200 pt-8 pb-3 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF9D5C]/10 rounded-full blur-[120px] -mr-48 -mt-48 opacity-30"></div>

      <div className="max-w-7xl mx-auto px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-12 gap-y-6 mb-6 justify-items-center lg:justify-items-start">
          {/* Brand Column */}
          <div className="w-full max-w-[200px]">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl tracking-tight" style={{ color: '#FF9D5C', fontFamily: "'Baloo 2', cursive", fontWeight: 600 }}>I-ON</span>
              <span className="text-2xl tracking-tight" style={{ color: '#40B4FF', fontFamily: "'Baloo 2', cursive", fontWeight: 600 }}>Infotech</span>
            </Link>
            <p className="text-slate-700 font-light text-sm leading-relaxed">
              Pioneering the next generation of digital infrastructure through high-end consultancy and bespoke software engineering.
            </p>
          </div>

          {/* Company Column */}
          <div className="w-full max-w-[200px]">
            <h4 className="text-slate-900 font-regular text-sm uppercase tracking-wide mb-3 border-b border-slate-200 pb-2 inline-block">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">About</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Services</Link></li>
              <li><Link to="/careers" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Career</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Mission</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Vision</Link></li>
              <li><Link to="/contact" className="text-slate-600 hover:text-[#FF9D5C] text-sm font-regular transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="w-full max-w-[200px]">
            <h4 className="text-slate-900 font-regular text-sm uppercase tracking-wide mb-3 border-b border-slate-200 pb-2 inline-block">Core Services</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Web Development</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Mobile Application</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">ERP System</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">LMS Solution</Link></li>
              <li><Link to="/services" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="w-full max-w-[200px]">
            <h4 className="text-slate-900 font-regular text-sm uppercase tracking-wide mb-3 border-b border-slate-200 pb-2 inline-block">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Terms of Service</Link></li>
              <li><Link to="/" className="text-slate-600 hover:text-[#40B4FF] text-sm font-regular transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="w-full max-w-[200px]">
            <h4 className="text-slate-900 font-regular text-sm uppercase tracking-wide mb-3 border-b border-slate-200 pb-2 inline-block">Contact</h4>
            <ul className="space-y-3 mb-4">
              <li className="flex items-start gap-2 group">
                <div className="bg-[#FF9D5C]/10 p-1.5 rounded-lg flex-shrink-0">
                  <MapPin size={14} className="text-[#FF9D5C]" strokeWidth={2} />
                </div>
                <span className="text-slate-700 text-xs font-regular leading-relaxed">
                  First Floor No-105, Gurudwara chowk, Shree Ganesh Building, near Akurdi Railway Station Rd, Akurdi, Pune-411033
                </span>
              </li>
              <li className="flex items-center gap-2 group">
                <div className="bg-[#40B4FF]/10 p-1.5 rounded-lg flex-shrink-0">
                  <Mail size={14} className="text-[#40B4FF]" strokeWidth={2} />
                </div>
                <a href="mailto:info@i-oninfotech.in" className="text-slate-700 hover:text-slate-950 text-xs font-regular transition-colors">
                  info@i-oninfotech.in
                </a>
              </li>
              <li className="flex items-center gap-2 group">
                <div className="bg-[#FF9D5C]/10 p-1.5 rounded-lg flex-shrink-0">
                  <Phone size={14} className="text-[#FF9D5C]" strokeWidth={2} />
                </div>
                <a href="tel:+91911 211 5522" className="text-slate-700 hover:text-slate-950 text-xs font-regular transition-colors">
                  +91 911 211 5522
                </a>
              </li>
            </ul>
            
            <div className="flex gap-3 mt-4">
              <a href="https://www.instagram.com/i_oninfotech?igsh=MWFodzc4NDZzejdx" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-white hover:text-[#FF9D5C] hover:border-[#FF9D5C]/30 transition-all shadow-sm" aria-label="Instagram">
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a href="https://www.linkedin.com/company/i-oninfotech" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-white hover:text-[#40B4FF] hover:border-[#40B4FF]/30 transition-all shadow-sm" aria-label="LinkedIn">
                <Linkedin size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Line and Credits */}
        <div className="pt-3 border-t-2 border-slate-300 text-center">
          <p className="text-slate-800 font-regular text-sm tracking-normal">
            All rights reserved by <span style={{ color: '#000000' }}>I-ON Infotech</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
