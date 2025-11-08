import React, { useState, useEffect } from 'react';
import { Heart, Activity, Stethoscope, CheckCircle, Brain, Clock, X } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

// Premium Custom Icons
const PremiumHeart = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" 
          fill="url(#heartGrad)" stroke="url(#heartGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="9" cy="9" r="1" fill="white" opacity="0.6"/>
  </svg>
);

const PremiumSearch = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="searchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <circle cx="11" cy="11" r="8" stroke="url(#searchGrad)" strokeWidth="2" fill="url(#searchGrad)" fillOpacity="0.1"/>
    <path d="m21 21-4.35-4.35" stroke="url(#searchGrad)" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="11" cy="11" r="3" stroke="url(#searchGrad)" strokeWidth="1.5" fill="none"/>
  </svg>
);

const PremiumWrench = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="wrenchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" 
          stroke="url(#wrenchGrad)" strokeWidth="2" fill="url(#wrenchGrad)" fillOpacity="0.2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="17" cy="7" r="1" fill="white" opacity="0.6"/>
  </svg>
);

const PremiumTrendingUp = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="trendGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <path d="m22 7-8.5 8.5-5-5L2 17" stroke="url(#trendGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M16 7h6v6" stroke="url(#trendGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <circle cx="13.5" cy="15.5" r="1.5" fill="url(#trendGrad)"/>
    <circle cx="8.5" cy="10.5" r="1.5" fill="url(#trendGrad)"/>
  </svg>
);

const PremiumShield = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" 
          stroke="url(#shieldGrad)" strokeWidth="2" fill="url(#shieldGrad)" fillOpacity="0.1" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12l2 2 4-4" stroke="url(#shieldGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const PremiumTarget = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="targetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10" stroke="url(#targetGrad)" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="6" stroke="url(#targetGrad)" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="2" fill="url(#targetGrad)"/>
    <circle cx="12" cy="12" r="1" fill="white" opacity="0.6"/>
  </svg>
);

const PremiumUsers = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <defs>
      <linearGradient id="usersGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="url(#usersGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <circle cx="9" cy="7" r="4" stroke="url(#usersGrad)" strokeWidth="2" fill="url(#usersGrad)" fillOpacity="0.1"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="url(#usersGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="url(#usersGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const programs = [
  {
    title: 'Back & Neck Pain Relief',
    description: 'Comprehensive solutions for chronic back and neck pain.',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Heart />, text: 'Pain Reduction Techniques' },
      { icon: <Activity />, text: 'Mobility Restoration' },
    ],
    detailedInfo: {
      subtitle: 'Break Free from Chronic Pain. Reclaim Your Life.',
      icon: <Heart />,
      sections: [
        { icon: <PremiumSearch />, title: 'Comprehensive Pain Assessment', description: 'In-depth evaluation to identify pain sources and contributing factors.' },
        { icon: <PremiumWrench />, title: 'Manual Therapy Techniques', description: 'Hands-on treatment to release tension and improve tissue mobility.' },
        { icon: <PremiumTrendingUp />, title: 'Progressive Exercise Programs', description: 'Gradual strengthening and mobility exercises tailored to your pain level.' },
        { icon: <PremiumShield />, title: 'Posture & Ergonomics', description: 'Education on proper body mechanics and workplace setup to prevent pain.' },
        { icon: <PremiumTarget />, title: 'Pain Management Strategies', description: 'Evidence-based techniques for managing and reducing chronic pain.' },
        { icon: <PremiumUsers />, title: 'Long-term Pain Relief', description: 'Sustainable strategies for maintaining pain-free movement and function.' }
      ]
    }
  },
  {
    title: 'Joint Pain Management',
    description: 'Specialized care for arthritis and joint-related pain.',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Stethoscope />, text: 'Non-Invasive Treatment' },
      { icon: <Brain />, text: 'Holistic Pain Approach' },
    ],
    isCenter: true,
  },
  {
    title: 'Headache & Migraine Relief',
    description: 'Targeted treatment for chronic headaches and migraines.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Clock />, text: 'Fast-Acting Relief' },
      { icon: <CheckCircle />, text: 'Prevention Strategies' },
    ],
    detailedInfo: {
      subtitle: 'Relief from Chronic Headaches. Live Without Limits.',
      icon: <Brain />,
      sections: [
        { icon: <PremiumSearch />, title: 'Headache Pattern Analysis', description: 'Identify triggers and patterns contributing to chronic headaches and migraines.' },
        { icon: <PremiumWrench />, title: 'Cervical Spine Treatment', description: 'Address neck and upper back tension that contributes to headaches.' },
        { icon: <PremiumTrendingUp />, title: 'Trigger Point Therapy', description: 'Release muscular tension points that cause referred head pain.' },
        { icon: <PremiumShield />, title: 'Stress Management', description: 'Techniques to reduce stress-related headache triggers.' },
        { icon: <PremiumTarget />, title: 'Lifestyle Modifications', description: 'Guidance on sleep, hydration, and ergonomics to prevent headaches.' },
        { icon: <PremiumUsers />, title: 'Prevention Program', description: 'Long-term strategies to reduce frequency and intensity of headaches.' }
      ]
    }
  },
];

const ProgramDetailModal = ({ isOpen, onClose, program }) => {
  if (!isOpen || !program || !program.detailedInfo) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl w-full relative animate-[slideUp_0.4s_ease-out] flex flex-col" style={{ maxWidth: '500px', maxHeight: '85vh' }}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all duration-300 hover:rotate-90 z-10 bg-gray-800/50 rounded-full p-2"
        >
          <X size={20} />
        </button>
        
        <div className="relative p-6 pb-4 flex-shrink-0">
          <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="inline-block p-2.5 bg-rose-500/20 rounded-xl mb-3">
              {React.cloneElement(program.detailedInfo.icon, { 
                size: 28,
                strokeWidth: 2
              })}
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Open Sans', sans-serif" }}>
              {program.title}
            </h2>
            
            <p className="text-rose-300 text-xs md:text-sm font-medium" style={{ fontFamily: "'Roboto', sans-serif" }}>
              {program.detailedInfo.subtitle}
            </p>
          </div>
        </div>

        <div className="px-6 overflow-y-auto flex-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#f43f5e #1f2937' }}>
          <div className="space-y-2.5 pb-4">
            {program.detailedInfo.sections.map((section, idx) => (
              <div 
                key={idx}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-3 border border-gray-700/50 hover:border-rose-500/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-9 h-9 bg-rose-500/20 rounded-lg flex items-center justify-center group-hover:bg-rose-500/30 transition-all duration-300">
                    {React.cloneElement(section.icon, {
                      size: 18,
                      strokeWidth: 2.5
                    })}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold text-sm mb-1" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                      {section.title}
                    </h4>
                    <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: "'Roboto', sans-serif" }}>
                      {section.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 md:p-6 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50 flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                openCitaModal();
              }}
              className="flex-1 py-3 px-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold transition-all duration-300 transform hover:scale-105 text-sm shadow-lg"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Book a Consultation
            </button>
            <button
              onClick={onClose}
              className="sm:w-auto px-6 py-3 border-2 border-rose-500 text-rose-400 hover:bg-rose-500/10 rounded-full font-semibold transition-all duration-300 text-sm whitespace-nowrap"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Back to Programs
            </button>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        .overflow-y-auto::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 10px;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #f43f5e;
          border-radius: 10px;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #e11d48;
        }
      `}</style>
    </div>
  );
};

const ProgramCard = ({ program, onLearnMore, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  const getCardStyle = () => {
    if (index === 0) {
      return {
        transform: 'perspective(1200px) rotateY(15deg)',
        transformOrigin: 'center center',
      };
    }
    if (index === 2) {
      return {
        transform: 'perspective(1200px) rotateY(-15deg)',
        transformOrigin: 'center center',
      };
    }
    return {};
  };

  const isCenter = program.isCenter;

  if (isCenter) {
    return (
      <div 
        className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 w-[320px] bg-white flex-col h-[420px] hidden md:flex ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="overflow-hidden">
          <img 
            src={program.imageUrl} 
            alt={program.title}
            className="w-full h-40 object-cover transition-transform duration-700 hover:scale-110"
          />
        </div>
        
        <div className="p-6 flex flex-col flex-1 justify-between bg-white">
          <div>
            <h2 className="text-base font-bold mb-4 text-gray-800 leading-tight" style={{ fontFamily: "'Open Sans', sans-serif" }}>{program.title}</h2>
            
            <ul className="space-y-3 mb-4">
              {program.features.map((feature, idx) => (
                <li 
                  key={idx} 
                  className="flex items-start gap-2 text-sm transition-all duration-300 hover:translate-x-1"
                >
                  <span className="text-rose-500 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125">
                    {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
                  </span>
                  <span className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <button 
            onClick={openCitaModal}
            className="w-full px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium transition-all duration-300 text-sm hover:shadow-lg hover:scale-105"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Book Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 w-[320px] h-[420px] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={getCardStyle()}
    >
      <img 
        src={program.imageUrl} 
        alt={program.title}
        className="absolute inset-0 w-full h-full object-cover brightness-[0.45] transition-all duration-700 hover:brightness-[0.55] hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90 transition-opacity duration-500 hover:opacity-90"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-rose-500/50 via-rose-400/30 to-transparent"></div>
      
      <div className="relative h-full p-6 flex flex-col justify-end text-white">
        <h2 className="text-lg font-bold mb-4 leading-tight transition-transform duration-300 hover:translate-x-1" style={{ fontFamily: "'Open Sans', sans-serif" }}>{program.title}</h2>
        
        <ul className="space-y-2.5 mb-6">
          {program.features.map((feature, idx) => (
            <li 
              key={idx} 
              className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1"
            >
              <span className="text-rose-300 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125">
                {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
              </span>
              <span className="leading-snug" style={{ fontFamily: "'Roboto', sans-serif" }}>{feature.text}</span>
            </li>
          ))}
        </ul>
        
        <button 
          onClick={onLearnMore}
          className="w-full px-6 py-2.5 border-2 border-white hover:bg-white hover:text-gray-900 text-white rounded-full font-medium transition-all duration-300 text-sm hover:scale-105"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

const ChronicPainSection = () => {
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Merriweather:wght@700;900&family=Open+Sans:wght@400;600;700&family:Roboto:wght@400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    const timer = setTimeout(() => setTitleVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleLearnMore = (program) => {
    if (program.detailedInfo) {
      setSelectedProgram(program);
      setDetailModalOpen(true);
    } else {
      openCitaModal();
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('servicesP');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <div className="w-full relative" style={{ height: '850px' }}>
        <div className="flex h-full">
          <div className="w-full relative">
            <img 
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200"
              alt="Chronic pain management"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-gray-900/30"></div>
            
            <div className="absolute inset-0 flex flex-col justify-between px-12 py-16 max-w-2xl">
              <div></div>
              
              <div>
                <h1 className="text-6xl font-bold text-white mb-8 leading-tight" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  Live Pain-Free.<br />
                  Move Freely.<br />
                  Feel Better
                </h1>
                <p className="text-lg text-gray-100 mb-12 leading-relaxed max-w-xl" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Our evidence-based chronic pain management programs combine manual therapy, exercise, and education to help you overcome persistent pain without surgery or medication dependence.
                </p>
                <div>
                  <button
                    onClick={scrollToServices}
                    className="px-12 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 uppercase text-sm tracking-wider shadow-xl"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    EXPLORE OUR PROGRAMS
                  </button>
                </div>
              </div>

              <div id="servicesP">
                <p className="text-sm text-gray-200" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Trusted by thousands of patients. Certified pain management specialists.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="programs" className="relative py-20 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #ffe4e6 0%, #f5f5f5 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-rose-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-100 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center mb-12 transition-all duration-1000 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: "'Open Sans', sans-serif" }}>
              Chronic Pain Management Programs
            </h2>
            <p className="text-lg text-gray-600" style={{ fontFamily: "'Roboto', sans-serif" }}>
              Comprehensive solutions for lasting pain relief and improved quality of life
            </p>
          </div>

          <div className="relative mb-16">
            <div className="hidden md:flex justify-center items-start gap-8 max-w-[1400px] mx-auto">
              <div className="w-[220px] flex-shrink-0 pt-12">
                <h3 className="text-lg font-bold mb-3 text-gray-900" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  Our Approach
                </h3>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  We address the root causes of chronic pain through personalized, non-invasive treatment approaches.
                </p>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-yellow-500 text-lg">★</span>
                    <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>5/5 Stars</span>
                  </div>
                  <p className="text-sm text-gray-700 italic leading-tight mb-1" style={{ fontFamily: "'Roboto', sans-serif" }}>
                    "Finally found real relief"
                  </p>
                  <p className="text-sm text-gray-600" style={{ fontFamily: "'Roboto', sans-serif" }}>
                    — Jennifer M., Patient
                  </p>
                </div>
              </div>

              <div className="flex gap-6 justify-center">
                {programs.map((program, index) => (
                  <ProgramCard 
                    key={index}
                    program={program}
                    index={index}
                    onLearnMore={() => handleLearnMore(program)}
                  />
                ))}
              </div>

              <div className="w-[220px] flex-shrink-0 pt-12">
                <h3 className="text-lg font-bold mb-3 text-gray-900" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  What to Expect
                </h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>Pain Assessment</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>Treatment Plan</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>Manual Therapy</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>Progress Tracking</span>
                  </li>
                </ul>
                <a 
                  href="#"
                  className="flex items-center gap-1 text-rose-600 hover:text-rose-700 text-sm font-semibold transition-all duration-300 group"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  View Success Stories
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <div className="md:hidden relative">
              <div className="overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <div className="flex gap-6 px-8">
                  {programs.filter(program => !program.isCenter).map((program, index) => (
                    <div key={index} className="snap-center flex-shrink-0" style={{ width: 'calc(100vw - 4rem)' }}>
                      <div className="flex justify-center">
                        <ProgramCard 
                          program={program}
                          index={index}
                          onLearnMore={() => handleLearnMore(program)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              </div>
              
              <p className="text-center text-sm text-gray-600 mt-3" style={{ fontFamily: "'Roboto', sans-serif" }}>
                ← Swipe to explore programs →
              </p>
            </div>
          </div>

          <div className="mt-16 mb-8">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                Patient Success Stories
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="text-gray-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>Michael R.</p>
                    <p className="text-xs text-gray-600" style={{ fontFamily: "'Roboto', sans-serif" }}>Chronic Back Pain</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 italic" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  "After 10 years of pain, I'm finally living normally again. Read more."
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="text-rose-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>Lisa K.</p>
                    <p className="text-xs text-gray-600" style={{ fontFamily: "'Roboto', sans-serif" }}>Chronic Migraines</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 italic" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  "My headaches have reduced by 80%. Life-changing treatment. Read more."
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="text-rose-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>Evidence-Based Care</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Proven techniques backed by scientific research and clinical studies.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-rose-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>Long-term Relief</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Sustainable strategies for lasting pain management and prevention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-50 animate-[slideInRight_0.6s_ease-out]">
        <button
          onClick={openCitaModal}
          className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group overflow-hidden"
          style={{ width: '320px' }}
        >
          <div className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 rounded-full blur-2xl group-hover:bg-rose-500/30 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Heart className="text-rose-500 animate-[bounce_2s_ease-in-out_infinite]" size={24} />
                <h3 className="text-lg font-bold" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  Ready for Relief?
                </h3>
              </div>
              
              <p className="text-sm text-gray-300 mb-4 leading-tight" style={{ fontFamily: "'Roboto', sans-serif" }}>
                Start Your Pain-Free Journey Today
              </p>
              
              <div className="flex items-center justify-center gap-2 text-rose-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                <span style={{ fontFamily: "'Open Sans', sans-serif" }}>Book Consultation</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>

            <span className="absolute -top-2 -right-2 w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse shadow-lg">
              !
            </span>
          </div>
        </button>
      </div>

      <section className="py-20" style={{ background: 'linear-gradient(180deg, #ffe4e6 0%, #f5f5f5 100%)' }}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Open Sans', sans-serif", color: '#003366' }}>
              WHY CHOOSE OUR CLINIC
            </h2>
            <p className="text-lg md:text-xl mb-6" style={{ fontFamily: "'Roboto', sans-serif", color: '#003366' }}>
              Compassionate care focused on your long-term pain relief and wellness.
            </p>
            <div className="w-32 h-1 bg-rose-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-lg relative">
              <div className="h-48 overflow-hidden rounded-t-3xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600&h=400"
                  alt="Non-Invasive Treatment"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-rose-300/60 via-rose-200/30 to-transparent"></div>
              </div>
              <div className="absolute top-36 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl z-10">
                <Heart className="text-rose-500" size={40} />
              </div>
              <div className="p-6 pt-16 text-center">
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Open Sans', sans-serif", color: '#003366' }}>
                  NON-INVASIVE
                </h3>
                <p className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Drug-free, surgery-free solutions for lasting pain relief.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg relative">
              <div className="h-48 overflow-hidden rounded-t-3xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=400"
                  alt="Expert Specialists"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-rose-300/60 via-rose-200/30 to-transparent"></div>
              </div>
              <div className="absolute top-36 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl z-10">
                <Stethoscope className="text-rose-500" size={40} />
              </div>
              <div className="p-6 pt-16 text-center">
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Open Sans', sans-serif", color: '#003366' }}>
                  EXPERT<br />SPECIALISTS
                </h3>
                <p className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Certified kinesiologists specializing in chronic pain management.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg relative">
              <div className="h-48 overflow-hidden rounded-t-3xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600&h=400"
                  alt="Holistic Approach"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-rose-300/60 via-rose-200/30 to-transparent"></div>
              </div>
              <div className="absolute top-36 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl z-10">
                <Brain className="text-rose-500" size={40} />
              </div>
              <div className="p-6 pt-16 text-center">
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Open Sans', sans-serif", color: '#003366' }}>
                  HOLISTIC<br />APPROACH
                </h3>
                <p className="text-gray-700" style={{ fontFamily: "'Roboto', sans-serif" }}>
                  Addressing physical, mental, and lifestyle factors for complete healing.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={openCitaModal}
              className="px-10 py-4 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 text-lg"
              style={{ fontFamily: "'Open Sans', sans-serif", backgroundColor: '#003366' }}
            >
              START YOUR PAIN-FREE JOURNEY
            </button>
          </div>
        </div>
      </section>

      <ProgramDetailModal
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        program={selectedProgram}
      />

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ChronicPainSection;