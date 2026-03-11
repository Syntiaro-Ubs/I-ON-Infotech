import React, { useEffect, useState } from 'react';
import { Briefcase, MapPin, ArrowUpRight, Zap, Award, Globe, Heart, X, Upload, CheckCircle, Send, ChevronDown } from 'lucide-react';

const Careers = () => {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jobs = [
    { title: "HR Executive", type: "Office Work", location: "Pune, MH", dept: "Human Resources" },
    { title: "Web Developer", type: "Office Work", location: "Pune, MH", dept: "Engineering" },
    { title: "Data Analyst", type: "Office Work", location: "Pune, MH", dept: "Analytics" },
    { title: "Full Stack Java Developer", type: "Office Work", location: "Pune, MH", dept: "Engineering" },
    { title: "UI/UX Developer", type: "Office Work", location: "Pune, MH", dept: "Design" },
    { title: "Business Analyst", type: "Office Work", location: "Pune, MH", dept: "Consulting" },
    { title: "Digital Marketing", type: "Office Work", location: "Pune, MH", dept: "Marketing" },
    { title: "Content Writer", type: "Office Work", location: "Pune, MH", dept: "Content" },
  ];

  const handleApply = (job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
    setIsSubmitted(false);
    document.body.style.overflow = 'hidden';
  };

  const closePortal = () => {
    setIsApplyModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        closePortal();
      }, 2500);
    }, 1500);
  };

  return (
    <div className="bg-[#FCFAF8]">
      {/* HERO SECTION WITH BACKGROUND BANNER */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/career.png" 
            alt="Careers Hero Background" 
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: '50% 70%' }}
          />
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FCFAF8]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-24">
          <div className="reveal">
            <span className="text-[10px] text-[#2563EB] font-regular tracking-[0.2em] uppercase mb-8 inline-block">JOIN OUR TEAM</span>
            <h1 className="text-4xl md:text-6xl leading-[1.1] text-slate-900 mb-8 tracking-tighter font-regular max-w-4xl mx-auto">
              Do the best <span className="text-[#FF9D5C]">work</span> <br /> of your career.
            </h1>
            <p className="text-slate-800 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              We are a collective of thinkers, builders, and dreamers who believe that technology should be as beautiful as it is functional. Join our growing Pune studio.
            </p>
          </div>
        </div>
      </section>

      {/* CULTURE SECTION */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="reveal relative">
              <img 
                src="/assets/teamcollabaration.jpg" 
                alt="Team Collaboration" 
                className="shadow-2xl transition-all duration-1000 hover:scale-105" 
              />
              <div className="absolute -bottom-8 -right-8 glass p-8 border border-white/80 soft-shadow">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-[#FF9D5C]">
                    <Heart size={24} fill="currentColor" className="opacity-20" />
                  </div>
                  <div>
                    <div className="text-slate-900 text-lg font-regular">People First</div>
                    <div className="text-[9px] text-slate-500 font-regular uppercase tracking-[0.15em]">Our Core Philosophy</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal space-y-12">
              <div>
                <span className="text-[10px] text-slate-400 font-regular tracking-[0.2em] uppercase mb-4 block">WHY I-ON</span>
                <h3 className="text-4xl text-slate-900 font-regular mb-6 leading-tight">Excellence in every frame.</h3>
                <p className="text-slate-800 font-light leading-relaxed text-lg">
                  We provide an environment where high-end engineering meets creative freedom. We value precision, autonomy, and the pursuit of excellence in our modern Pune hub.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Globe size={20} />, text: "Modern office space in Pune." },
                  { icon: <Zap size={20} />, text: "Top 5% industry compensation." },
                  { icon: <Award size={20} />, text: "Continuous learning sabbaticals." },
                  { icon: <Heart size={20} />, text: "Minimal bureaucracy, maximal trust." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="text-[#FF9D5C] mt-1">{item.icon}</div>
                    <p className="text-slate-700 text-sm font-regular leading-relaxed uppercase tracking-wider">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS GRID */}
      <section className="py-16 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div>
                <span className="text-[10px] text-[#40B4FF] font-regular tracking-[0.2em] uppercase mb-4 block">OPPORTUNITIES</span>
                <h3 className="text-4xl text-slate-900 font-regular">Current Openings in Pune</h3>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {jobs.map((job, i) => (
                <div key={i} className="reveal glass p-8 rounded-[3rem] flex flex-col group hover:bg-white transition-all duration-500 soft-shadow border border-[#40B4FF] h-full">
                  <div className="flex flex-col gap-6 flex-grow">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[9px] font-regular text-[#FF9D5C] uppercase tracking-[0.2em] bg-orange-50 px-3 py-1.5 rounded-full">{job.dept}</span>
                      <span className="text-[9px] font-regular text-slate-500 uppercase tracking-[0.2em] bg-slate-50 px-3 py-1.5 rounded-full">{job.type}</span>
                    </div>
                    
                    <h4 className="text-xl text-slate-900 font-regular transition-colors group-hover:text-[#40B4FF] leading-snug">
                      {job.title}
                    </h4>
                    
                    <div className="space-y-3 mt-auto">
                      <div className="flex items-center gap-3 text-slate-800 font-regular text-xs uppercase tracking-wider">
                        <MapPin size={14} strokeWidth={1.5} className="text-[#FF9D5C]" /> 
                        {job.location}
                      </div>
                      <div className="flex items-center gap-3 text-slate-800 font-regular text-xs uppercase tracking-wider">
                        <Briefcase size={14} strokeWidth={1.5} className="text-[#40B4FF]" /> 
                        Office Work
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleApply(job)}
                    className="mt-10 bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] w-full py-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em] font-regular group/btn transition-all hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white"
                  >
                    Apply <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={closePortal}></div>
          <div className="relative bg-white rounded-[2rem] w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl border border-white/20 flex flex-col animate-in fade-in zoom-in duration-300">
            <div className="p-6 md:p-8 pb-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <div>
                <span className="text-[9px] text-[#FF9D5C] font-regular tracking-[0.2em] uppercase block mb-1">Applying for</span>
                <h3 className="text-xl md:text-2xl text-slate-900 font-regular">{selectedJob?.title}</h3>
                <p className="text-slate-800 text-[10px] uppercase tracking-widest font-regular mt-1 flex items-center gap-2">
                   <MapPin size={10} className="text-[#40B4FF]" /> Pune Studio
                </p>
              </div>
              <button onClick={closePortal} className="w-10 h-10  bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-all hover:bg-slate-50">
                <X size={20} />
              </button>
            </div>
            <div className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar bg-white">
              {isSubmitted ? (
                <div className="py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} className="text-emerald-500" />
                  </div>
                  <h4 className="text-xl text-slate-900 font-regular mb-3">Application Sent</h4>
                  <p className="text-slate-700 font-regular text-sm max-w-[240px] mx-auto leading-relaxed">
                    We've received your data. Our team will review it and get in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">First Name</label>
                      <input required type="text" placeholder="e.g. Rahul" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#40B4FF]/5 focus:border-[#40B4FF] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Last Name</label>
                      <input required type="text" placeholder="e.g. Sharma" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#40B4FF]/5 focus:border-[#40B4FF] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Email Identifier</label>
                      <input required type="email" placeholder="rahul@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#FF9D5C]/5 focus:border-[#FF9D5C] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Contact Number</label>
                      <input required type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#FF9D5C]/5 focus:border-[#FF9D5C] transition-all text-slate-900 text-sm font-regular placeholder:text-slate-400" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Education Level</label>
                    <div className="relative max-w-sm">
                      <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#40B4FF]/5 focus:border-[#40B4FF] transition-all text-slate-900 text-sm font-regular appearance-none cursor-pointer">
                        <option value="" disabled selected>Select level</option>
                        <option value="High School">High School</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Master's Degree">Master's Degree</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={14} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Curriculum Vitae</label>
                    <div className="relative group">
                      <input required type="file" className="hidden" id="resume-upload" />
                      <label htmlFor="resume-upload" className="w-full flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl py-6 px-4 cursor-pointer hover:border-[#40B4FF] hover:bg-slate-100 transition-all">
                        <Upload size={18} className="text-slate-400 mb-2 group-hover:text-[#40B4FF]" />
                        <span className="text-[12px] text-slate-900 font-regular mb-0.5">Attach Resume</span>
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest">PDF / DOCX</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-[0.12em] text-slate-800 font-regular ml-1">Links / Portfolio (Optional)</label>
                    <textarea rows={3} placeholder="GitHub or personal website links..." className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-4 focus:ring-[#FF9D5C]/5 focus:border-[#FF9D5C] transition-all text-slate-900 text-sm font-regular resize-none placeholder:text-slate-400"></textarea>
                  </div>
                  <div className="pt-6 border-t border-slate-100 flex flex-col items-center gap-4">
                    <button type="submit" disabled={isSubmitting} className="w-auto min-w-[200px] bg-transparent border-2 border-[#FF9D5C] text-[#FF9D5C] px-8 py-3.5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em] font-regular transition-all hover:bg-[#FF9D5C] hover:text-white active:bg-[#FF9D5C] active:text-white disabled:opacity-70 shadow-lg group">
                      {isSubmitting ? <><div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>Sending</> : <>Submit <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
                    </button>
                    <p className="text-[8px] text-slate-500 text-center uppercase tracking-[0.1em] font-regular max-w-[220px] leading-relaxed">
                      Your data is handled according to our secure recruitment policy.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;