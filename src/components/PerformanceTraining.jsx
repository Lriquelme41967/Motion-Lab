import React, { useState, useEffect } from 'react';
import { Zap, TrendingUp, Users, CheckCircle, Flame, Dumbbell, X, Search, Wrench, Award, Shield, Crosshair, Flag, ArrowRight, Sparkles, Clock, Heart, Target } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

const programs = [
  {
    title: 'Athletic Performance',
    description: 'Maximize speed, power, and endurance for competitive advantage.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Zap />, text: 'Speed & Explosiveness' },
      { icon: <TrendingUp />, text: 'Peak Performance Training' },
    ],
    detailedInfo: {
      subtitle: 'Train Smarter. Perform Harder. Compete Better.',
      icon: <Zap />,
      sections: [
        { icon: <Search />, title: 'Performance Assessment', description: 'Advanced testing to identify strengths and areas for improvement in your athletic profile.' },
        { icon: <Wrench />, title: 'Speed & Agility Training', description: 'Specialized programs to enhance quickness, footwork, and reactive movements.' },
        { icon: <Award />, title: 'Power Development', description: 'Explosive training protocols to increase vertical jump, throwing distance, and acceleration.' },
        { icon: <Shield />, title: 'Sport-Specific Conditioning', description: 'Tailored workouts designed for your specific sport and competitive demands.' },
        { icon: <Crosshair />, title: 'Mental Performance', description: 'Psychological conditioning to enhance focus, confidence, and competitive edge.' },
        { icon: <Flag />, title: 'Competition Readiness', description: 'Peak preparation strategies to ensure optimal performance on game day.' }
      ]
    }
  },
  {
    title: 'Strength & Conditioning',
    description: 'Build functional strength and athletic conditioning.',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Flame />, text: 'Muscle Development' },
      { icon: <Dumbbell />, text: 'Functional Strength' },
    ],
    isCenter: true,
  },
  {
    title: 'Elite Athlete Programs',
    description: 'Advanced training for serious competitive athletes.',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Users />, text: 'Personalized Coaching' },
      { icon: <TrendingUp />, text: 'Advanced Periodization' },
    ],
    detailedInfo: {
      subtitle: 'The Next Level. Unlock Your Full Potential.',
      icon: <Users />,
      sections: [
        { icon: <Search />, title: 'Elite Assessment Protocol', description: 'Comprehensive biomechanical and physiological testing for elite-level athletes.' },
        { icon: <Wrench />, title: 'Periodized Training Plans', description: 'Scientifically-designed periodization to peak at the right time.' },
        { icon: <Award />, title: 'Elite Coaching', description: '1-on-1 coaching with experienced trainers who understand championship-level demands.' },
        { icon: <Shield />, title: 'Recovery & Nutrition', description: 'Integrated recovery protocols and nutritional guidance for peak performance.' },
        { icon: <Crosshair />, title: 'Sports Science Integration', description: 'Data-driven analysis and wearable technology to optimize training.' },
        { icon: <Flag />, title: 'Championship Preparation', description: 'Specialized programs leading up to major competitions and championships.' }
      ]
    }
  },
];

const stats = [
  { icon: <Award />, number: '250+', label: 'Elite Athletes Trained' },
  { icon: <Clock />, number: '10+', label: 'Years Coaching' },
  { icon: <Target />, number: '95%', label: 'Goal Achievement Rate' },
  { icon: <Flame />, number: '100%', label: 'Certified Coaches' }
];

const whyChooseItems = [
  { 
    icon: <Zap />, 
    title: "Elite Training", 
    desc: "Advanced periodization and sports science-driven methods.",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600&h=400"
  },
  { 
    icon: <Users />, 
    title: "Certified Coaches", 
    desc: "Experience with professional and collegiate athletes.", 
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600&h=400" 
  },
  { 
    icon: <TrendingUp />, 
    title: "Data-Driven", 
    desc: "Performance tracking and analytics to measure progress.", 
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600&h=400" 
  }
];

const ProgramDetailModal = ({ isOpen, onClose, program }) => {
  if (!isOpen || !program || !program.detailedInfo) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl w-full relative animate-[slideUp_0.4s_ease-out] flex flex-col border border-orange-500/20" style={{ maxWidth: '520px', maxHeight: '90vh' }}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-500/10 rounded-full blur-3xl"></div>
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-all duration-300 hover:rotate-90 z-10 bg-slate-800/80 backdrop-blur-sm rounded-full p-2.5 border border-slate-700/50 hover:border-orange-500/50"
        >
          <X size={20} />
        </button>

        <div className="relative p-8 pb-6 flex-shrink-0">
          <div className="relative z-10">
            <div className="inline-flex p-4 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl mb-5 border border-orange-500/30 backdrop-blur-sm">
              {React.cloneElement(program.detailedInfo.icon, { className: "text-orange-400", size: 32, strokeWidth: 2 })}
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{program.title}</h2>
            <p className="text-orange-400 font-semibold text-base">{program.detailedInfo.subtitle}</p>
          </div>
        </div>

        <div className="px-8 overflow-y-auto flex-1 custom-scrollbar">
          <div className="space-y-3.5 pb-6">
            {program.detailedInfo.sections.map((section, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/60 hover:border-orange-500/50 transition-all duration-300 group hover:transform hover:scale-[1.02]">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-orange-500/30 to-red-500/20 rounded-xl flex items-center justify-center group-hover:from-orange-500/40 group-hover:to-red-500/30 transition-all duration-300 border border-orange-500/20">
                    {React.cloneElement(section.icon, { className: "text-orange-400", size: 20, strokeWidth: 2.5 })}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold text-base mb-1.5 tracking-tight">{section.title}</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{section.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-900/90 backdrop-blur-lg border-t border-slate-700/50 flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                openCitaModal();
              }}
              className="flex-1 group relative overflow-hidden py-3.5 px-5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white rounded-full font-bold transition-all duration-300 transform hover:scale-105 text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-400/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Book a Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button
              onClick={onClose}
              className="sm:w-auto px-7 py-3.5 border-2 border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-full font-bold transition-all duration-300 text-sm backdrop-blur-sm"
            >
              Back
            </button>
          </div>
        </div>
      </div>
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
    if (index === 0) return { transform: 'perspective(1200px) rotateY(12deg)', transformOrigin: 'center center' };
    if (index === 2) return { transform: 'perspective(1200px) rotateY(-12deg)', transformOrigin: 'center center' };
    return {};
  };

  const isCenter = program.isCenter;

  if (isCenter) {
    return (
      <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-orange-500/20 hover:-translate-y-3 w-[320px] bg-gradient-to-br from-white to-slate-50 flex-col h-[420px] hidden md:flex border-2 border-slate-200 hover:border-orange-400/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
        <div className="overflow-hidden relative">
          <img src={program.imageUrl} alt={program.title} className="w-full h-40 object-cover transition-transform duration-700 hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        </div>
        <div className="p-6 flex flex-col flex-1 justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="text-orange-500" size={18} />
              <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Featured Program</span>
            </div>
            <h2 className="text-base font-bold mb-4 text-slate-900 leading-tight">{program.title}</h2>
            <ul className="space-y-3 mb-4">
              {program.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1 group">
                  <span className="text-orange-500 flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-125">
                    {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
                  </span>
                  <span className="text-slate-700 font-medium">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <button 
            onClick={openCitaModal}
            className="w-full group relative overflow-hidden px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white rounded-full font-bold transition-all duration-300 text-sm hover:shadow-lg hover:shadow-orange-500/50 hover:scale-105 border border-orange-400/30"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Book Consultation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-orange-500/30 hover:-translate-y-3 w-[320px] h-[420px] group border border-slate-800/50 hover:border-orange-500/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={getCardStyle()}>
      <img src={program.imageUrl} alt={program.title} className="absolute inset-0 w-full h-full object-cover brightness-[0.4] transition-all duration-700 group-hover:brightness-[0.5] group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-slate-900/95 transition-opacity duration-500"></div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-orange-500/30 via-orange-400/10 to-transparent"></div>
      
      <div className="absolute top-4 right-4 z-10">
        <div className="px-3 py-1.5 bg-orange-500/20 backdrop-blur-md rounded-full border border-orange-400/30">
          <span className="text-xs font-bold text-orange-300 uppercase tracking-wider">Premium</span>
        </div>
      </div>

      <div className="relative h-full p-6 flex flex-col justify-end text-white">
        <h2 className="text-lg font-bold mb-4 leading-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-300">{program.title}</h2>
        <ul className="space-y-2.5 mb-6">
          {program.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1">
              <span className="text-orange-400 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125 bg-orange-500/20 rounded-lg p-1 backdrop-blur-sm">
                {React.cloneElement(feature.icon, { size: 14, strokeWidth: 2.5 })}
              </span>
              <span className="leading-snug font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>
        <button 
          onClick={onLearnMore} 
          className="w-full group/btn relative overflow-hidden px-6 py-3 border-2 border-white/80 hover:border-orange-400 bg-white/5 hover:bg-white backdrop-blur-sm hover:text-slate-900 text-white rounded-full font-bold transition-all duration-300 text-sm hover:scale-105 hover:shadow-lg"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Learn More
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </div>
  );
};

const PerformanceTrainingSection = () => {
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [titleVisible, setTitleVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTitleVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const statsSection = document.getElementById('stats-section');
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setStatsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLearnMore = (program) => {
    if (program.detailedInfo) {
      setSelectedProgram(program);
      setDetailModalOpen(true);
    }
  };

  const scrollToServices = () => {
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <div className="w-full relative" style={{ height: '900px' }}>
        <div className="flex h-full">
          <div className="w-full relative">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" alt="Performance training" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-slate-900/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            
            <div className="absolute top-8 left-0 right-0 flex justify-center">
              <div className="px-6 py-2.5 bg-orange-500/20 backdrop-blur-md rounded-full border border-orange-400/30">
                <span className="text-sm font-bold text-orange-300 uppercase tracking-wider">Elite Performance Training</span>
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col justify-between px-12 py-16 max-w-3xl">
              <div></div>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
                  <Sparkles className="text-orange-400" size={16} />
                  <span className="text-sm font-semibold text-white">Science-Backed Training Methods</span>
                </div>
                <h1 className="text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
                  Train Like a Champion.<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Compete at Your Best.</span><br />
                  Achieve Your Goals
                </h1>
                <p className="text-xl text-slate-200 mb-12 leading-relaxed max-w-2xl font-light">
                  Elite performance training programs designed for athletes who demand excellence. Train with certified coaches using cutting-edge methods to unlock your full potential.
                </p>
                <div className="flex gap-4">
                  <button onClick={scrollToServices} className="group relative overflow-hidden px-10 py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 uppercase text-sm tracking-wider shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 border border-orange-400/30">
                    <span className="relative z-10 flex items-center gap-2">
                      Explore Programs
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                  <button className="px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-full transition-all duration-300 border-2 border-white/30 hover:border-white/50 uppercase text-sm tracking-wider">
                    Learn More
                  </button>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-8 text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-orange-400" size={20} />
                    <span className="text-sm font-medium">250+ Elite Athletes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-orange-400" size={20} />
                    <span className="text-sm font-medium">Certified Coaches</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-orange-400" size={20} />
                    <span className="text-sm font-medium">Data-Driven Results</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div id="stats-section" className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center transition-all duration-700 delay-${index * 100} ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl mb-4 border border-orange-500/30">
                  {React.cloneElement(stat.icon, { className: "text-orange-400", size: 28 })}
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-300 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Programs Section */}
      <div id="programs" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-slate-100 via-white to-slate-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-20 left-10 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-red-200 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full mb-4 border border-orange-500/20">
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Our Programs</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Elite Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Programs</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Customized coaching designed to elevate your athletic performance and competitive edge
            </p>
          </div>

          <div className="relative mb-20">
            <div className="hidden md:flex justify-center items-start gap-10 max-w-[1500px] mx-auto">
              <div className="w-[240px] flex-shrink-0 pt-16">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-300">
                  <div className="inline-flex p-3 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl mb-4 border border-orange-500/30">
                    <Zap className="text-orange-600" size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-slate-900">Our Approach</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Science-based training methods combined with personalized coaching to maximize your athletic potential and competitive performance.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-7 justify-center">
                {programs.map((program, index) => (
                  <ProgramCard key={index} program={program} index={index} onLearnMore={() => handleLearnMore(program)} />
                ))}
              </div>
              
              <div className="w-[240px] flex-shrink-0 pt-16">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-300">
                  <div className="inline-flex p-3 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl mb-4 border border-orange-500/30">
                    <Dumbbell className="text-orange-600" size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-slate-900">What You'll Get</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-sm group">
                      <CheckCircle className="text-orange-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={16} />
                      <span className="text-slate-700 font-medium">Expert Coaching</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm group">
                      <CheckCircle className="text-orange-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={16} />
                      <span className="text-slate-700 font-medium">Progress Tracking</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="md:hidden relative">
               <div className="overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                   <div className="flex gap-6 px-8">
                       {programs.filter(p => !p.isCenter).map((program, index) => (
                           <div key={index} className="snap-center flex-shrink-0" style={{ width: 'calc(100vw - 4rem)' }}>
                               <div className="flex justify-center">
                                   <ProgramCard program={program} index={index} onLearnMore={() => handleLearnMore(program)} />
                               </div>
                           </div>
                       ))}
                   </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <section className="py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full mb-4 border border-orange-500/20">
              <Shield className="text-orange-600" size={16} />
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Why Choose Us</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6">
              Elite Coaching <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Excellence</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Science-based coaching for competitive athletes who demand measurable results
            </p>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
            {whyChooseItems.map((item, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-xl relative text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 border border-slate-200 hover:border-orange-400/50 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="h-56 rounded-t-3xl overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent"></div>
                </div>
                
                <div className="absolute top-[176px] left-1/2 -translate-x-1/2 z-10">
                  <div className="w-28 h-28 bg-gradient-to-br from-white to-slate-50 rounded-2xl flex items-center justify-center shadow-2xl ring-1 ring-slate-200 group-hover:ring-orange-400/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-orange-500/30">
                      {React.cloneElement(item.icon, { className: "text-orange-600", size: 40, strokeWidth: 1.8 })}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-20 relative">
                  <h3 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wide mb-4 group-hover:text-orange-600 transition-colors duration-300">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-base">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={openCitaModal}
              className="group relative overflow-hidden px-12 py-5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/50 text-lg border border-orange-400/30"
            >
              <span className="relative z-10 flex items-center gap-3">
                START YOUR TRAINING
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <p className="text-sm text-slate-500 mt-4">Free performance assessment • Flexible training times • Results guaranteed</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 backdrop-blur-sm rounded-full mb-4 border border-orange-400/30">
              <Heart className="text-orange-400" size={16} />
              <span className="text-sm font-bold text-orange-300 uppercase tracking-wider">Success Stories</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Athletes Achieving <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Greatness</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Real results from real athletes who've taken their performance to the next level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Marcus T.",
                role: "Professional Soccer Player",
                quote: "Improved my speed by 15% in just 8 weeks. The training methods are next-level. Game-changing results!",
                rating: 5
              },
              {
                name: "Jessica L.",
                role: "Track & Field Athlete",
                quote: "Best training program I've ever done. The coaches understand what it takes to compete at the highest level.",
                rating: 5
              },
              {
                name: "David K.",
                role: "College Basketball Player",
                quote: "My vertical jump increased 6 inches and my conditioning is at an all-time high. Worth every session!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/60 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 text-yellow-400">⭐</div>
                  ))}
                </div>
                <p className="text-slate-300 text-base leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-full flex items-center justify-center border border-orange-500/30">
                    <Users className="text-orange-400" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-orange-600 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
            <Sparkles className="text-white" size={16} />
            <span className="text-sm font-bold text-white uppercase tracking-wider">Begin Your Journey</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            Ready to Unlock<br />Your Full Potential?
          </h2>
          <p className="text-xl text-orange-50 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join elite athletes who train with purpose. Our expert coaches are ready to design your personalized performance program today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button 
              onClick={openCitaModal}
              className="group relative overflow-hidden px-10 py-5 bg-white hover:bg-slate-50 text-orange-600 font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
            >
              <span className="relative z-10 flex items-center gap-3">
                BOOK FREE ASSESSMENT
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-10 py-5 bg-transparent hover:bg-white/10 backdrop-blur-sm text-white font-bold rounded-full transition-all duration-300 border-2 border-white/50 hover:border-white text-lg">
              CALL US NOW
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span className="text-sm font-medium">No Experience Required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span className="text-sm font-medium">Flexible Schedule</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} />
              <span className="text-sm font-medium">Results Driven</span>
            </div>
          </div>
        </div>
      </section>

      {/* Floating CTA Button */}
      <div className="fixed bottom-8 right-8 z-50 animate-[slideInRight_0.6s_ease-out]">
        <button
          onClick={openCitaModal}
          className="bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group overflow-hidden"
          style={{ width: '320px' }}
        >
          <div className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl group-hover:bg-orange-500/30 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Dumbbell className="text-orange-500 animate-[bounce_2s_ease-in-out_infinite]" size={24} />
                <h3 className="text-lg font-bold">Ready to Train?</h3>
              </div>
              
              <p className="text-sm text-slate-300 mb-4 leading-tight">
                Start Your Elite Performance Program
              </p>
              
              <div className="flex items-center justify-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                <span>Book Now</span>
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>

            <span className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse shadow-lg">
              !
            </span>
          </div>
        </button>
      </div>
            
      <ProgramDetailModal isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} program={selectedProgram} />

      <style jsx global>{`
        @keyframes slideUp { 
          from { opacity: 0; transform: translateY(30px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        @keyframes fadeIn { 
          from { opacity: 0; } 
          to { opacity: 1; } 
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.3); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #f97316, #dc2626); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #fb923c, #ef4444); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default PerformanceTrainingSection;