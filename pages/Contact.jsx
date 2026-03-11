import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);
  
  const formRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validateField = (name, value) => {
    let error = '';
    const fieldLabel = name.charAt(0).toUpperCase() + name.slice(1);
    
    if (!value.trim()) {
      error = `${fieldLabel} required`;
    } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Invalid email';
    } else if (name === 'message' && value.trim().length < 10) {
      error = 'Min. 10 characters';
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ name: true, email: true, subject: true, message: true });
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
    }, 1500);
  };

  return (
    <div className="bg-[#FCFAF8]">
      {/* HERO SECTION WITH BACKGROUND BANNER */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/contact.png" 
            alt="Contact Hero Background" 
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: '50% 70%' }}
          />
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FCFAF8]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-24">
          <div className="reveal">
            <span className="text-[10px] text-[#2563EB] font-regular tracking-[0.2em] uppercase mb-8 inline-block">CONNECT WITH US</span>
            <h1 className="text-4xl md:text-6xl leading-[1.1] text-slate-900 mb-8 tracking-tighter font-regular max-w-4xl mx-auto">
              Let's Start a <span className="text-[#FF9D5C]">Conversation</span>.
            </h1>
            <p className="text-slate-800 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Have a project in mind or just want to say hi? We'd love to hear from you. Our team of experts is ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5 space-y-12 reveal">
            <div className="glass p-10 md:p-14 rounded-[4rem] border border-[#40B4FF] soft-shadow bg-white/40">
              <h3 className="text-2xl text-slate-900 font-regular mb-12">Contact Information</h3>
              <div className="space-y-10">
                <div className="flex gap-8 items-start group">
                  <div className="w-14 h-14 bg-orange-50/80 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-100 shadow-sm border border-orange-100/50">
                    <MapPin size={24} className="text-[#FF9D5C]" strokeWidth={1.5} />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2 font-regular">Our Studio</h4>
                    <p className="text-slate-900 font-light text-base leading-relaxed">
                      123 Business Avenue, Suite 500<br />
                      <span className="text-slate-600 text-[14px]">Silicon Valley, CA 94025</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-8 items-start group">
                  <div className="w-14 h-14 bg-blue-50/80 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:bg-blue-100 shadow-sm border border-blue-100/50">
                    <Mail size={24} className="text-[#40B4FF]" strokeWidth={1.5} />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2 font-regular">Email Address</h4>
                    <a href="mailto:info@i-oninfotech.in" className="text-slate-900 font-light text-base transition-colors hover:text-[#40B4FF]">
                      info@i-oninfotech.in
                    </a>
                  </div>
                </div>

                <div className="flex gap-8 items-start group">
                  <div className="w-14 h-14 bg-orange-50/80 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-100 shadow-sm border border-orange-100/50">
                    <Phone size={24} className="text-[#FF9D5C]" strokeWidth={1.5} />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2 font-regular">Phone Number</h4>
                    <a href="tel:+919112115522" className="text-slate-900 font-light text-base transition-colors hover:text-[#FF9D5C]">
                      +91 911 211 5522
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 border border-[#40B4FF] rounded-[3rem] bg-white/50 backdrop-blur-sm">
              <h4 className="text-slate-900 font-regular mb-4 text-base">Work with us</h4>
              <p className="text-slate-700 font-light text-sm leading-relaxed mb-6">
                Are you a visionary consultant or a creative engineer looking for your next challenge? Check out our open positions in Pune.
              </p>
              <a href="/#/careers" className="text-[#FF9D5C] text-[11px] uppercase tracking-[0.2em] font-regular inline-flex items-center gap-3 group border-b border-[#FF9D5C]/20 pb-0.5 transition-colors hover:text-slate-900">
                Join our team <span className="group-hover:translate-x-2 transition-transform">→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            <div 
              ref={formRef}
              className={`glass bg-white p-12 md:p-16 rounded-[4rem] border border-[#40B4FF] soft-shadow transition-transform ${shouldShake ? 'animate-shake' : ''}`}
            >
              {isSubmitted ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-10">
                    <CheckCircle size={40} className="text-emerald-500" />
                  </div>
                  <h3 className="text-3xl text-slate-900 font-regular mb-4">Message Received</h3>
                  <p className="text-slate-700 text-base font-light mb-12 max-w-xs mx-auto">Thank you for reaching out. Our consultants will get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-[#FF9D5C] text-[11px] uppercase tracking-[0.2em] font-regular border-b border-[#FF9D5C]/30 pb-0.5 hover:text-slate-900 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-slate-800 ml-1 font-regular">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Doe" 
                        className={`w-full bg-[#FCFAF8] border ${errors.name ? 'border-red-300 ring-4 ring-red-50' : 'border-slate-100'} rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-[#40B4FF]/5 focus:border-[#40B4FF] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400`}
                      />
                      {errors.name && (
                        <p className="text-[10px] text-red-500 ml-1 flex items-center gap-1.5 mt-1">
                          <AlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-slate-800 ml-1 font-regular">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="john@example.com" 
                        className={`w-full bg-[#FCFAF8] border ${errors.email ? 'border-red-300 ring-4 ring-red-50' : 'border-slate-100'} rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-[#FF9D5C]/5 focus:border-[#FF9D5C] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400`}
                      />
                      {errors.email && (
                        <p className="text-[10px] text-red-500 ml-1 flex items-center gap-1.5 mt-1">
                          <AlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-slate-800 ml-1 font-regular">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enterprise Consultancy Inquiry" 
                      className={`w-full bg-[#FCFAF8] border ${errors.subject ? 'border-red-300 ring-4 ring-red-50' : 'border-slate-100'} rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-[#40B4FF]/5 focus:border-[#40B4FF] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400`}
                    />
                    {errors.subject && (
                      <p className="text-[10px] text-red-500 ml-1 flex items-center gap-1.5 mt-1">
                        <AlertCircle size={12} /> {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 relative">
                    <div className="flex justify-between items-center pr-1">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-slate-800 ml-1 font-regular">Message</label>
                      <span className={`text-[10px] tracking-widest ${formData.message.length > 900 ? 'text-red-400' : 'text-slate-300'}`}>
                        {formData.message.length}/1000
                      </span>
                    </div>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={6}
                      maxLength={1000}
                      placeholder="How can we help you transform your business?" 
                      className={`w-full bg-[#FCFAF8] border ${errors.message ? 'border-red-300 ring-4 ring-red-50' : 'border-slate-100'} rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-[#FF9D5C]/5 focus:border-[#FF9D5C] transition-all text-slate-900 text-sm font-regular resize-none placeholder:text-slate-400`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-[10px] text-red-500 ml-1 flex items-center gap-1.5 mt-1">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-6 flex justify-center">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-12 py-5 uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-4 hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white transition-all soft-shadow group disabled:opacity-70 disabled:cursor-not-allowed w-auto min-w-[240px] font-regular"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-3">
                          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing
                        </span>
                      ) : (
                        <>
                          Send Inquiry <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
