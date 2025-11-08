import React, { useState, useEffect } from 'react';
import { Monitor, Briefcase, Home, CheckCircle, Sparkles, Layers, X, Search, Settings, TrendingUp, Shield, Target, Users, Award, BarChart3, Wrench } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

const programs = [
  {
    title: 'Office Ergonomics',
    description: 'Optimize your workspace for health and productivity.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Monitor />, text: 'Workstation Optimization' },
      { icon: <Sparkles />, text: 'Posture Analysis' },
    ],
    detailedInfo: {
      subtitle: 'Work Smarter. Feel Better. Perform Longer.',
      icon: <Monitor />,
      sections: [
        { icon: <Search />, title: 'Workstation Assessment', description: 'Comprehensive evaluation of your desk setup, chair, monitor position, and equipment.' },
        { icon: <Wrench />, title: 'Customized Recommendations', description: 'Personalized adjustments for your specific body type and work requirements.' },
        { icon: <TrendingUp />, title: 'Posture Training', description: 'Learn proper sitting and standing techniques to reduce strain and fatigue.' },
        { icon: <Shield />, title: 'Injury Prevention', description: 'Strategies to prevent repetitive strain injuries and chronic pain.' },
        { icon: <Target />, title: 'Equipment Guidance', description: 'Expert advice on ergonomic chairs, keyboards, mice, and accessories.' },
        { icon: <Users />, title: 'Follow-up Support', description: 'Ongoing guidance to ensure long-term ergonomic success.' }
      ]
    }
  },
  {
    title: 'Home Office Setup',
    description: 'Create a healthy and productive remote workspace.',
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Home />, text: 'Remote Work Solutions' },
      { icon: <Layers />, text: 'Space Optimization' },
    ],
    isCenter: true,
  },
  {
    title: 'Corporate Wellness',
    description: 'Team ergonomic assessments for workplace health.',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600',
    features: [
      { icon: <Briefcase />, text: 'Team Assessments' },
      { icon: <CheckCircle />, text: 'Productivity Boost' },
    ],
    detailedInfo: {
      subtitle: 'Healthy Teams. Better Results. Lower Costs.',
      icon: <Briefcase />,
      sections: [
        { icon: <Search />, title: 'Workplace Audit', description: 'Comprehensive evaluation of your office environment and workstations.' },
        { icon: <Settings />, title: 'Team Training', description: 'Group workshops on ergonomic best practices and injury prevention.' },
        { icon: <Award />, title: 'Individual Assessments', description: 'One-on-one evaluations for each team member with personalized recommendations.' },
        { icon: <Shield />, title: 'Risk Reduction', description: 'Identify and mitigate ergonomic risks that lead to workplace injuries.' },
        { icon: <BarChart3 />, title: 'ROI Analysis', description: 'Track improvements in productivity and reduction in injury-related costs.' },
        { icon: <Users />, title: 'Ongoing Support', description: 'Quarterly check-ins and updates to maintain optimal ergonomic standards.' }
      ]
    }
  },
];

const ProgramDetailModal = ({ isOpen, onClose, program }) => {
  if (!isOpen || !program || !program.detailedInfo) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl w-full relative flex flex-col" style={{ maxWidth: '500px', maxHeight: '85vh' }}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all duration-300 hover:rotate-90 z-10 bg-gray-800/50 rounded-full p-2">
          <X size={20} />
        </button>
        
        <div className="relative p-6 pb-4 flex-shrink-0">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="inline-block p-2.5 bg-blue-500/20 rounded-xl mb-3">
              {React.cloneElement(program.detailedInfo.icon, { className: "text-blue-400", size: 28, strokeWidth: 2 })}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{program.title}</h2>
            <p className="text-blue-300 text-xs md:text-sm font-medium">{program.detailedInfo.subtitle}</p>
          </div>
        </div>

        <div className="px-6 overflow-y-auto flex-1">
          <div className="space-y-2.5 pb-4">
            {program.detailedInfo.sections.map((section, idx) => (
              <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-3 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 group">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-9 h-9 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-all duration-300">
                    {React.cloneElement(section.icon, { className: "text-blue-400", size: 18, strokeWidth: 2.5 })}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold text-sm mb-1">{section.title}</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">{section.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 md:p-6 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50 flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => { onClose(); openCitaModal(); }} className="flex-1 py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold transition-all duration-300 transform hover:scale-105 text-sm shadow-lg">
              Book Assessment
            </button>
            <button onClick={onClose} className="sm:w-auto px-6 py-3 border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 rounded-full font-semibold transition-all duration-300 text-sm whitespace-nowrap">
              Back to Programs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProgramCard = ({ program, onBookClick, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  const getCardStyle = () => {
    if (index === 0) return { transform: 'perspective(1200px) rotateY(15deg)', transformOrigin: 'center center' };
    if (index === 2) return { transform: 'perspective(1200px) rotateY(-15deg)', transformOrigin: 'center center' };
    return {};
  };

  if (program.isCenter) {
    return (
      <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 w-[320px] bg-white flex-col h-[420px] hidden md:flex ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="overflow-hidden">
          <img src={program.imageUrl} alt={program.title} className="w-full h-40 object-cover transition-transform duration-700 hover:scale-110" />
        </div>
        <div className="p-6 flex flex-col flex-1 justify-between bg-white">
          <div>
            <h2 className="text-base font-bold mb-4 text-gray-800 leading-tight">{program.title}</h2>
            <ul className="space-y-3 mb-4">
              {program.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm transition-all duration-300 hover:translate-x-1">
                  <span className="text-blue-500 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125">
                    {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
                  </span>
                  <span className="text-gray-700">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <button onClick={openCitaModal} className="w-full px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-medium transition-all duration-300 text-sm hover:shadow-lg hover:scale-105">
            Book Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 w-[320px] h-[420px] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={getCardStyle()}>
      <img src={program.imageUrl} alt={program.title} className="absolute inset-0 w-full h-full object-cover brightness-[0.45] transition-all duration-700 hover:brightness-[0.55] hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90 transition-opacity duration-500 hover:opacity-90"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-blue-500/50 via-blue-400/30 to-transparent"></div>
      <div className="relative h-full p-6 flex flex-col justify-end text-white">
        <h2 className="text-lg font-bold mb-4 leading-tight transition-transform duration-300 hover:translate-x-1">{program.title}</h2>
        <ul className="space-y-2.5 mb-6">
          {program.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm transition-all duration-300 hover:translate-x-1">
              <span className="text-blue-300 flex-shrink-0 mt-0.5 transition-transform duration-300 hover:scale-125">
                {React.cloneElement(feature.icon, { size: 16, strokeWidth: 2.5 })}
              </span>
              <span className="leading-snug">{feature.text}</span>
            </li>
          ))}
        </ul>
        <button onClick={onBookClick} className="w-full px-6 py-2.5 border-2 border-white hover:bg-white hover:text-gray-900 text-white rounded-full font-medium transition-all duration-300 text-sm hover:scale-105">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default function ErgonomicAssessmentsSection({ onOpenBooking }) {
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Roboto:wght@400;500&display=swap';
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
      if (onOpenBooking) onOpenBooking();
    }
  };

  const handleBookAppointment = () => {
    if (onOpenBooking) onOpenBooking();
  };

  const scrollToServices = () => {
    const element = document.getElementById('servicesP');
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen">
      <div className="w-full relative" style={{ height: '850px' }}>
        <div className="flex h-full">
          <div className="w-full relative">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" alt="Ergonomic workspace" className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-gray-900/30"></div>
            <div className="absolute inset-0 flex flex-col justify-between px-12 py-16 max-w-2xl">
              <div className="text-white text-xs font-semibold tracking-wide opacity-80"></div>
              <div>
                <h1 className="text-6xl font-bold text-white mb-8 leading-tight">Work Comfortably.<br />Prevent Injuries.<br />Boost Productivity</h1>
                <p className="text-lg text-gray-100 mb-12 leading-relaxed max-w-xl">Our professional ergonomic assessments help you create healthier, more productive workspaces that prevent pain and enhance performance.</p>
                <button onClick={scrollToServices} className="px-12 py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 uppercase text-sm tracking-wider shadow-xl">
                  EXPLORE OUR SERVICES
                </button>
              </div>
              <div id="servicesP">
                <p className="text-sm text-gray-200">Trusted by Fortune 500 companies. Certified ergonomic specialists.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="programs" className="relative py-20 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #dbeafe 0%, #f5f5f5 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Ergonomic Assessment Services</h2>
            <p className="text-lg text-gray-600">Professional workspace evaluations to optimize health and productivity</p>
          </div>

          <div className="relative mb-16">
            <div className="hidden md:flex justify-center items-start gap-8 max-w-[1400px] mx-auto">
              <div className="w-[220px] flex-shrink-0 pt-12">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Our Expertise</h3>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">Evidence-based ergonomic solutions backed by biomechanics and occupational health research.</p>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-yellow-500 text-lg">★</span>
                    <span className="font-bold text-gray-900 text-sm">5/5 Stars</span>
                  </div>
                  <p className="text-sm text-gray-700 italic leading-tight mb-1">"Eliminated my neck pain completely"</p>
                  <p className="text-sm text-gray-600">— David K., Client</p>
                </div>
              </div>

              <div className="flex gap-6 justify-center">
                {programs.map((program, index) => (
                  <ProgramCard key={index} program={program} index={index} onBookClick={() => handleLearnMore(program)} />
                ))}
              </div>

              <div className="w-[220px] flex-shrink-0 pt-12">
                <h3 className="text-lg font-bold mb-3 text-gray-900">What's Included</h3>
                <ul className="space-y-2 mb-4">
                  {['Full Workspace Audit', 'Detailed Report', 'Product Recommendations', 'Follow-up Support'].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold transition-all duration-300 group">
                  View Case Studies
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <div className="md:hidden relative">
              <div className="overflow-x-auto snap-x snap-mandatory pb-8" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <div className="flex gap-6 px-8">
                  {programs.filter(p => !p.isCenter).map((program, index) => (
                    <div key={index} className="snap-center flex-shrink-0" style={{ width: 'calc(100vw - 4rem)' }}>
                      <div className="flex justify-center">
                        <ProgramCard program={program} index={index} onBookClick={() => handleLearnMore(program)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-3">← Swipe to explore services →</p>
            </div>
          </div>

          <div className="mt-16 mb-8">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Client Success Stories</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { icon: <Briefcase />, title: 'Tech Startup', sub: '50 Employees', text: '"Reduced sick days by 40% after ergonomic improvements."', color: 'gray-200' },
                { icon: <Monitor />, title: 'Remote Worker', sub: 'Home Office Setup', text: '"No more shoulder pain. I can work all day comfortably."', color: 'blue-100' },
                { icon: <Sparkles />, title: 'Comprehensive Analysis', sub: '', text: 'Detailed evaluation covering all aspects of your workspace setup.', color: 'blue-100' },
                { icon: <CheckCircle />, title: 'Proven Results', sub: '', text: 'Measurable improvements in comfort, productivity, and health.', color: 'blue-100' }
              ].map((item, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-12 h-12 bg-${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                      {React.cloneElement(item.icon, { className: item.color.includes('blue') ? 'text-blue-600' : 'text-gray-600', size: 24 })}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                      {item.sub && <p className="text-xs text-gray-600">{item.sub}</p>}
                    </div>
                  </div>
                  <p className={`text-sm text-gray-700 ${item.text.startsWith('"') ? 'italic' : ''}`}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-40">
        <button onClick={openCitaModal} className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group overflow-hidden" style={{ width: '320px' }}>
          <div className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Monitor className="text-blue-500 animate-bounce" size={24} />
                <h3 className="text-lg font-bold">Need an Assessment?</h3>
              </div>
              <p className="text-sm text-gray-300 mb-4 leading-tight">Get Your Ergonomic Evaluation Today</p>
              <div className="flex items-center justify-center gap-2 text-blue-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                <span>Schedule Now</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
            <span className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse shadow-lg">!</span>
          </div>
        </button>
      </div>

      <section className="py-20" style={{ background: 'linear-gradient(180deg, #dbeafe 0%, #f5f5f5 100%)' }}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#003366' }}>WHY ERGONOMICS MATTER</h2>
            <p className="text-lg md:text-xl mb-6" style={{ color: '#003366' }}>Invest in your health, productivity, and long-term wellbeing.</p>
            <div className="w-32 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
            {[
              { img: 'photo-1486312338219-ce68d2c6f44d', icon: <Shield />, title: 'PREVENT INJURIES', text: 'Avoid repetitive strain injuries and chronic pain before they start.' },
              { img: 'photo-1454165804606-c3d57bc86b40', icon: <TrendingUp />, title: 'BOOST<br />PRODUCTIVITY', text: 'Comfortable workers are more focused, efficient, and engaged.' },
              { img: 'photo-1460925895917-afdab827c52f', icon: <Target />, title: 'REDUCE<br />COSTS', text: 'Lower healthcare costs and sick days with preventive ergonomics.' }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-lg relative">
                <div className="h-48 overflow-hidden rounded-t-3xl relative">
                  <img src={`https://images.unsplash.com/${item.img}?auto=format&fit=crop&q=80&w=600&h=400`} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blue-300/60 via-blue-200/30 to-transparent"></div>
                </div>
                <div className="absolute top-36 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl z-10">
                  {React.cloneElement(item.icon, { className: "text-blue-500", size: 40 })}
                </div>
                <div className="p-6 pt-16 text-center">
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#003366' }} dangerouslySetInnerHTML={{ __html: item.title }}></h3>
                  <p className="text-gray-700">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button onClick={openCitaModal} className="px-10 py-4 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 text-lg" style={{ backgroundColor: '#003366' }}>
              SCHEDULE YOUR ASSESSMENT
            </button>
          </div>
        </div>
      </section>

      <ProgramDetailModal isOpen={detailModalOpen} onClose={() => setDetailModalOpen(false)} program={selectedProgram} onBookAppointment={handleBookAppointment} />
    </div>
  );
}