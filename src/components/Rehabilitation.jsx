import React, { useState, useEffect } from 'react';
import { Stethoscope, Activity, User, CheckCircle, Network, Calendar, X, Search, Wrench, TrendingUp, Shield, MapPin, Flag, ArrowRight, Sparkles, Award, Clock, Heart } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

const programs = [
    {
        title: 'Sports Rehabilitation',
        description: 'Advanced recovery for athletes of all levels.',
        imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600',
        features: [
            { icon: <Activity />, text: 'Injury Recovery' },
            { icon: <CheckCircle />, text: 'Performance Optimization' },
        ],
        detailedInfo: {
            subtitle: 'Move Beyond Recovery. Optimize Your Performance.',
            icon: <Activity />,
            sections: [
                { icon: <Search />, title: 'Injury Assessment & Diagnosis', description: 'Comprehensive evaluation to identify root causes and create targeted recovery plans.' },
                { icon: <Wrench />, title: 'Post-Injury Rehabilitation', description: 'Evidence-based techniques to restore function and prevent re-injury.' },
                { icon: <TrendingUp />, title: 'Performance Optimization', description: 'Advanced training protocols to enhance athletic performance beyond baseline.' },
                { icon: <Shield />, title: 'Injury Prevention', description: 'Strengthen vulnerable areas and utilize biomechanics to avoid future injuries.' },
                { icon: <MapPin />, title: 'Personalized Recovery', description: 'Targeted training to build back to pre-injury fitness levels and beyond.' },
                { icon: <Flag />, title: 'Return-to-Sport Programs', description: 'Sport-specific conditioning to ensure a safe and confident return to competition.' }
            ]
        }
    },
    {
        title: 'Chronic Pain Management',
        description: 'Personalized manual techniques without surgery.',
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600',
        features: [
            { icon: <Stethoscope />, text: 'Root Cause Identification' },
            { icon: <User />, text: 'Sustainable Manual Techniques' },
        ],
        isCenter: true,
    },
    {
        title: 'Post-Surgical Rehabilitation',
        description: 'Comprehensive support for successful recovery.',
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600',
        features: [
            { icon: <Network />, text: 'Complete Functional Recovery' },
            { icon: <Calendar />, text: 'Personalized Follow-up Plan' },
        ],
        detailedInfo: {
            subtitle: 'Complete Recovery. Return to Your Best Self.',
            icon: <Network />,
            sections: [
                { icon: <Search />, title: 'Post-Surgery Assessment', description: 'Thorough evaluation of surgical site and functional limitations.' },
                { icon: <Wrench />, title: 'Early Mobilization', description: 'Safe, gradual movement to prevent stiffness and promote healing.' },
                { icon: <TrendingUp />, title: 'Strength & Flexibility', description: 'Progressive exercises to rebuild muscle strength and range of motion.' },
                { icon: <Shield />, title: 'Scar Tissue Management', description: 'Manual techniques to reduce adhesions and improve tissue mobility.' },
                { icon: <MapPin />, title: 'Functional Training', description: 'Real-world movement patterns to restore daily activity capabilities.' },
                { icon: <Flag />, title: 'Long-term Wellness', description: 'Ongoing support and exercises for sustained recovery and prevention.' }
            ]
        }
    },
];

const whyChooseItems = [
    { 
        icon: <Stethoscope />, 
        title: "Holistic Care", 
        desc: "Comprehensive, patient-centered care addressing root causes.",
        img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600&h=400" 
    },
    { 
        icon: <User />, 
        title: "Expert Practitioners", 
        desc: "Certified kinesiologists and therapists dedicated to your recovery.", 
        img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=400" 
    },
    { 
        icon: <Activity />, 
        title: "Active Recovery", 
        desc: "State-of-the-art equipment and active rehab for lasting results.", 
        img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600&h=400" 
    }
];

const stats = [
    { icon: <Award />, number: '500+', label: 'Success Stories' },
    { icon: <Clock />, number: '15+', label: 'Years Experience' },
    { icon: <Heart />, number: '98%', label: 'Patient Satisfaction' },
    { icon: <Shield />, number: '100%', label: 'Certified Specialists' }
];

const ProgramDetailModal = ({ isOpen, onClose, program }) => {
    if (!isOpen || !program || !program.detailedInfo) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl w-full relative animate-[slideUp_0.4s_ease-out] flex flex-col border border-cyan-500/20" style={{ maxWidth: '520px', maxHeight: '90vh' }}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
                
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 text-slate-400 hover:text-white transition-all duration-300 hover:rotate-90 z-10 bg-slate-800/80 backdrop-blur-sm rounded-full p-2.5 border border-slate-700/50 hover:border-cyan-500/50"
                >
                    <X size={20} />
                </button>

                <div className="relative p-8 pb-6 flex-shrink-0">
                    <div className="relative z-10">
                        <div className="inline-flex p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl mb-5 border border-cyan-500/30 backdrop-blur-sm">
                            {React.cloneElement(program.detailedInfo.icon, { className: "text-cyan-400", size: 32, strokeWidth: 2 })}
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{program.title}</h2>
                        <p className="text-cyan-400 font-semibold text-base">{program.detailedInfo.subtitle}</p>
                    </div>
                </div>

                <div className="px-8 overflow-y-auto flex-1 custom-scrollbar">
                    <div className="space-y-3.5 pb-6">
                        {program.detailedInfo.sections.map((section, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/60 hover:border-cyan-500/50 transition-all duration-300 group hover:transform hover:scale-[1.02]">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-cyan-500/30 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:from-cyan-500/40 group-hover:to-blue-500/30 transition-all duration-300 border border-cyan-500/20">
                                        {React.cloneElement(section.icon, { className: "text-cyan-400", size: 20, strokeWidth: 2.5 })}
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
                            className="flex-1 group relative overflow-hidden py-3.5 px-5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white rounded-full font-bold transition-all duration-300 transform hover:scale-105 text-sm shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 border border-cyan-400/30"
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
            <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-cyan-500/20 hover:-translate-y-3 w-[320px] bg-gradient-to-br from-white to-slate-50 flex-col h-[420px] hidden md:flex border-2 border-slate-200 hover:border-cyan-400/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl"></div>
                <div className="overflow-hidden relative">
                    <img src={program.imageUrl} alt={program.title} className="w-full h-40 object-cover transition-transform duration-700 hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between relative z-10">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="text-cyan-500" size={18} />
                            <span className="text-xs font-bold text-cyan-500 uppercase tracking-wider">Featured Program</span>
                        </div>
                        <h2 className="text-base font-bold mb-4 text-slate-900 leading-tight">{program.title}</h2>
                        <ul className="space-y-3 mb-4">
                            {program.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1 group">
                                    <span className="text-cyan-500 flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-125">
                                        {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
                                    </span>
                                    <span className="text-slate-700 font-medium">{feature.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <button 
                        onClick={openCitaModal}
                        className="w-full group relative overflow-hidden px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white rounded-full font-bold transition-all duration-300 text-sm hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 border border-cyan-400/30"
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
        <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-cyan-500/30 hover:-translate-y-3 w-[320px] h-[420px] group border border-slate-800/50 hover:border-cyan-500/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={getCardStyle()}>
            <img src={program.imageUrl} alt={program.title} className="absolute inset-0 w-full h-full object-cover brightness-[0.4] transition-all duration-700 group-hover:brightness-[0.5] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-slate-900/95 transition-opacity duration-500"></div>
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cyan-500/30 via-cyan-400/10 to-transparent"></div>
            
            

            <div className="relative h-full p-6 flex flex-col justify-end text-white">
                <h2 className="text-lg font-bold mb-4 leading-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-300">{program.title}</h2>
                <ul className="space-y-2.5 mb-6">
                    {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1">
                            <span className="text-cyan-400 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125 bg-cyan-500/20 rounded-lg p-1 backdrop-blur-sm">
                                {React.cloneElement(feature.icon, { size: 14, strokeWidth: 2.5 })}
                            </span>
                            <span className="leading-snug font-medium">{feature.text}</span>
                        </li>
                    ))}
                </ul>
                <button 
                    onClick={onLearnMore} 
                    className="w-full group/btn relative overflow-hidden px-6 py-3 border-2 border-white/80 hover:border-cyan-400 bg-white/5 hover:bg-white backdrop-blur-sm hover:text-slate-900 text-white rounded-full font-bold transition-all duration-300 text-sm hover:scale-105 hover:shadow-lg"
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

const RehabilitationSection = () => {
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
                        <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=2000" alt="Rehabilitation exercise" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-slate-900/40"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                        
                        <div className="absolute top-8 left-0 right-0 flex justify-center">
                            <div className="px-6 py-2.5 bg-cyan-500/20 backdrop-blur-md rounded-full border border-cyan-400/30">
                                <span className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Rehabilitation Services</span>
                            </div>
                        </div>

                        <div className="absolute inset-0 flex flex-col justify-between px-12 py-16 max-w-3xl">
                            <div></div>
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
                                    <Sparkles className="text-cyan-400" size={16} />
                                    <span className="text-sm font-semibold text-white">Kinesiology-Led Excellence</span>
                                </div>
                                <h1 className="text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
                                    Regain Strength.<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Restore Movement.</span><br />
                                    Renew Your Life
                                </h1>
                                <p className="text-xl text-slate-200 mb-12 leading-relaxed max-w-2xl font-light">
                                    Our evidence-based programs combine cutting-edge kinesiology with personalized care to help you overcome injury, manage chronic conditions, and unlock your body's full potential.
                                </p>
                                <div className="flex gap-4">
                                    <button onClick={scrollToServices} className="group relative overflow-hidden px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 uppercase text-sm tracking-wider shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 border border-cyan-400/30">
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
                                        <CheckCircle className="text-cyan-400" size={20} />
                                        <span className="text-sm font-medium">500+ Success Stories</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="text-cyan-400" size={20} />
                                        <span className="text-sm font-medium">Certified Specialists</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="text-cyan-400" size={20} />
                                        <span className="text-sm font-medium">Science-Based Approach</span>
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
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                </div>
                
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div 
                                key={index} 
                                className={`text-center transition-all duration-700 delay-${index * 100} ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl mb-4 border border-cyan-500/30">
                                    {React.cloneElement(stat.icon, { className: "text-cyan-400", size: 28 })}
                                </div>
                                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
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
                    <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-200 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-300 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className={`text-center mb-16 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 rounded-full mb-4 border border-cyan-500/20">
                            <span className="text-sm font-bold text-cyan-600 uppercase tracking-wider">Our Programs</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
                            Elite Rehabilitation <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Programs</span>
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                            Personalized, evidence-based solutions designed to restore your wellness, enhance movement, and optimize performance
                        </p>
                    </div>

                    <div className="relative mb-20">
                        <div className="hidden md:flex justify-center items-start gap-10 max-w-[1500px] mx-auto">
                            <div className="w-[240px] flex-shrink-0 pt-16">
                                <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-300">
                                    <div className="inline-flex p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl mb-4 border border-cyan-500/30">
                                        <Stethoscope className="text-cyan-600" size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold mb-3 text-slate-900">Our Philosophy</h3>
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                        We believe in a holistic, science-driven approach that addresses the root cause, not just symptoms, for lasting recovery and peak performance.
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
                                    <div className="inline-flex p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl mb-4 border border-cyan-500/30">
                                        <Activity className="text-cyan-600" size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold mb-3 text-slate-900">What to Expect</h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-2.5 text-sm group">
                                            <CheckCircle className="text-cyan-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={16} />
                                            <span className="text-slate-700 font-medium">Comprehensive Assessment</span>
                                        </li>
                                        <li className="flex items-start gap-2.5 text-sm group">
                                            <CheckCircle className="text-cyan-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={16} />
                                            <span className="text-slate-700 font-medium">Personalized Treatment Plan</span>
                                        </li>
                                        <li className="flex items-start gap-2.5 text-sm group">
                                            <CheckCircle className="text-cyan-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={16} />
                                            <span className="text-slate-700 font-medium">Ongoing Progress Tracking</span>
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
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-200 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl"></div>
                </div>
                
                <div className="container mx-auto px-4 max-w-7xl relative z-10">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 rounded-full mb-4 border border-cyan-500/20">
                            <Shield className="text-cyan-600" size={16} />
                            <span className="text-sm font-bold text-cyan-600 uppercase tracking-wider">Why Choose Us</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6">
                            Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Difference</span>
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                            World-class care that empowers healthier movement and a pain-free life
                        </p>
                        <div className="w-32 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-6 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
                        {whyChooseItems.map((item, index) => (
                            <div key={index} className="group bg-white rounded-3xl shadow-xl relative text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 border border-slate-200 hover:border-cyan-400/50 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                <div className="h-56 rounded-t-3xl overflow-hidden relative">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent"></div>
                                </div>
                                
                                <div className="absolute top-[176px] left-1/2 -translate-x-1/2 z-10">
                                    <div className="w-28 h-28 bg-gradient-to-br from-white to-slate-50 rounded-2xl flex items-center justify-center shadow-2xl ring-1 ring-slate-200 group-hover:ring-cyan-400/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                                        <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30">
                                            {React.cloneElement(item.icon, { className: "text-cyan-600", size: 40, strokeWidth: 1.8 })}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 pt-20 relative">
                                    <h3 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wide mb-4 group-hover:text-cyan-600 transition-colors duration-300">{item.title}</h3>
                                    <p className="text-slate-600 leading-relaxed text-base">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <button
                            onClick={openCitaModal}
                            className="group relative overflow-hidden px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/50 text-lg border border-cyan-400/30"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                BOOK YOUR CONSULTATION
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                        <p className="text-sm text-slate-500 mt-4">Free initial assessment • Flexible scheduling • Insurance accepted</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 backdrop-blur-sm rounded-full mb-4 border border-cyan-400/30">
                            <Heart className="text-cyan-400" size={16} />
                            <span className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Patient Stories</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
                            Transforming Lives <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Every Day</span>
                        </h2>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                            Real stories from real patients who've experienced remarkable recovery
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah M.",
                                role: "Marathon Runner",
                                quote: "After my knee injury, I thought my running days were over. The team here not only got me back on track but helped me achieve a personal best!",
                                rating: 5
                            },
                            {
                                name: "Michael T.",
                                role: "Office Professional",
                                quote: "Chronic back pain was affecting my work and life. Their holistic approach gave me lasting relief without surgery. Life-changing!",
                                rating: 5
                            },
                            {
                                name: "Jennifer L.",
                                role: "Post-Surgery Patient",
                                quote: "The post-surgical rehab program was incredible. Professional, caring, and effective. I recovered faster than expected!",
                                rating: 5
                            }
                        ].map((testimonial, index) => (
                            <div key={index} className="bg-gradient-to-br from-slate-800/80 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/60 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <div key={i} className="w-5 h-5 text-yellow-400">⭐</div>
                                    ))}
                                </div>
                                <p className="text-slate-300 text-base leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full flex items-center justify-center border border-cyan-500/30">
                                        <User className="text-cyan-400" size={24} />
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
            <section className="py-24 bg-gradient-to-br from-cyan-600 to-blue-600 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
                        <Sparkles className="text-white" size={16} />
                        <span className="text-sm font-bold text-white uppercase tracking-wider">Start Your Journey</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
                        Ready to Transform<br />Your Recovery?
                    </h2>
                    <p className="text-xl text-cyan-50 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Take the first step towards a pain-free, active lifestyle. Our expert team is ready to create your personalized rehabilitation plan.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <button 
                            onClick={openCitaModal}
                            className="group relative overflow-hidden px-10 py-5 bg-white hover:bg-slate-50 text-cyan-600 font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                BOOK FREE CONSULTATION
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
                            <span className="text-sm font-medium">No Referral Needed</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={20} />
                            <span className="text-sm font-medium">Same-Day Appointments</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={20} />
                            <span className="text-sm font-medium">Most Insurance Accepted</span>
                        </div>
                    </div>
                </div>
            </section>
            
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
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.3); border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #06b6d4, #3b82f6); border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #22d3ee, #60a5fa); }
                .scrollbar-hide::-webkit-scrollbar { display: none; }
            `}</style>
        </div>
    );
};

export default RehabilitationSection;