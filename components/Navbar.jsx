import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm' 
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo - Left */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0 z-50">
          <span className="text-2xl md:text-3xl tracking-tight" style={{ color: '#FF9D5C', fontFamily: "'Baloo 2', cursive", fontWeight: 600 }}>I-ON</span>
          <span className="text-2xl md:text-3xl tracking-tight" style={{ color: '#40B4FF', fontFamily: "'Baloo 2', cursive", fontWeight: 600 }}>Infotech</span>
        </Link>

        {/* Navigation Links - Centered (Desktop) */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[11px] tracking-[0.2em] uppercase transition-all duration-300 font-semibold ${
                location.pathname === link.path 
                  ? 'text-[#FF9D5C]' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions - Right (Desktop) */}
        <div className="hidden md:flex items-center">
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 p-2 text-slate-600" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Overlay Menu */}
      <div 
        className={`fixed inset-0 bg-white transition-all duration-500 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-2xl tracking-tighter transition-colors ${
                location.pathname === link.path ? 'text-[#FF9D5C]' : 'text-slate-900'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
