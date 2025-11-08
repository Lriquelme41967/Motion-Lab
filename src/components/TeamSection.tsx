import React, { useState, useEffect } from 'react';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'DR. CHEN, PT, DPT',
    title: 'Lead Kinesiologist',
    image: '/team/dr-chen.jpg',
    social: { linkedin: 'https://linkedin.com/in/drchen' },
  },
  {
    id: 2,
    name: 'LIAM SMITH',
    title: 'Performance Specialist',
    image: '/team/liam-smith.webp',
    social: { twitter: 'https://twitter.com/liamsmith' },
  },
  {
    id: 3,
    name: 'MARC JOHNSON',
    title: 'Wellness & Pain Management',
    image: '/team/marc-johnson.jpg',
    social: { twitter: 'https://twitter.com/marcj', instagram: 'https://instagram.com/marcj' },
  },
  {
    id: 4,
    name: 'ANNA LEE',
    title: 'Senior Rehabilitation Therapist',
    image: '/team/anna-lee.webp',
    social: { linkedin: 'https://linkedin.com/in/annalee' },
  },
  {
    id: 5,
    name: "JAVIER 'JAY' RODRIGUEZ",
    title: 'Sports Performance Coach',
    image: '/team/javier-rodriguez.webp',
    social: { twitter: 'https://twitter.com/jayrod' },
  },
  {
    id: 6,
    name: 'CHLOE DAVIS',
    title: 'Chronic Pain Specialist',
    image: '/team/chloe-davis.webp',
    social: { twitter: 'https://twitter.com/chloed', instagram: 'https://instagram.com/chloed' },
  },
];

export default function TeamSection() {
  const [hoveredMember, setHoveredMember] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [cardsVisible, setCardsVisible] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Detectar cuando las tarjetas entran en la vista
      const cards = document.querySelectorAll('.team-card');
      const windowHeight = window.innerHeight;
      
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardTop = rect.top;
        
        if (cardTop < windowHeight * 0.8 && !cardsVisible.includes(index)) {
          setCardsVisible(prev => [...prev, index]);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    const timer = setTimeout(() => setIsVisible(true), 100);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [cardsVisible]);

  return (
    <section id="team" className="relative py-16 md:py-24 bg-cover bg-center bg-fixed" 
      style={{ backgroundImage: 'url(/team/background-kinesiology.avif)' }}>
      
      {/* Overlay para oscurecer y desenfocar el fondo */}
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"></div>

      {/* Formas Geométricas Animadas con parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Círculos flotantes con efecto parallax */}
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-teal-400/10 animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}></div>
        <div className="absolute top-40 right-20 w-48 h-48 rounded-full bg-lime-400/10" 
          style={{ animation: 'float 6s ease-in-out infinite', transform: `translateY(${scrollY * 0.15}px)` }}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 rounded-full bg-green-400/10"
          style={{ animation: 'float 8s ease-in-out infinite 1s', transform: `translateY(${scrollY * 0.08}px)` }}></div>
        
        {/* Líneas decorativas con parallax */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-20"
          style={{ transform: `translateY(${scrollY * 0.05}px)` }}>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#14b8a6', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#84cc16', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path d="M0,100 Q250,50 500,100 T1000,100" stroke="url(#lineGradient)" strokeWidth="2" fill="none"
            style={{ animation: 'dash 20s linear infinite' }} strokeDasharray="10,5" />
          <path d="M0,300 Q300,250 600,300 T1200,300" stroke="url(#lineGradient)" strokeWidth="2" fill="none"
            style={{ animation: 'dash 25s linear infinite reverse' }} strokeDasharray="10,5" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
        @keyframes expandWidth {
          from { width: 0; }
          to { width: 6rem; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes slideInFromBottom {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .scroll-reveal {
          opacity: 0;
        }
        .scroll-reveal.active {
          opacity: 1;
          animation-duration: 0.8s;
          animation-fill-mode: both;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
        .scroll-reveal.active.from-left {
          animation-name: slideInFromLeft;
        }
        .scroll-reveal.active.from-right {
          animation-name: slideInFromRight;
        }
        .scroll-reveal.active.from-bottom {
          animation-name: slideInFromBottom;
        }
      `}</style>

      <div className="relative container mx-auto px-6 max-w-7xl text-white text-center">
        
        {/* Título y Subtítulo */}
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">MEET OUR TEAM</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-lime-400 mx-auto mt-2 rounded-full"
            style={{ animation: 'expandWidth 1.5s ease-out' }}></div>
          <p className="text-xl md:text-2xl text-gray-300 mt-6">Our Certified Kinesiology Experts & Inspiring Mentors</p>
        </div>

        {/* Cuadrícula de Miembros del Equipo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => {
            const direction = index % 3 === 0 ? 'from-left' : index % 3 === 1 ? 'from-right' : 'from-bottom';
            const isCardVisible = cardsVisible.includes(index);
            
            return (
              <div 
                key={member.id} 
                className={`team-card scroll-reveal ${isCardVisible ? 'active' : ''} ${direction} relative rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105`}
                style={{
                  background: `linear-gradient(135deg, ${
                    member.id % 3 === 0 ? '#14b8a6, #22d3ee' : 
                    member.id % 3 === 1 ? '#84cc16, #22c55e' : 
                    '#10b981, #14b8a6'
                  })`,
                  padding: '4px',
                  animationDelay: `${index * 150}ms`
                }}
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                {/* Efecto de brillo animado en hover */}
                {hoveredMember === member.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    style={{ animation: 'shimmer 1.5s ease-in-out' }}>
                  </div>
                )}
                
                <div className="bg-gray-900 rounded-3xl p-6 flex flex-col items-center text-center h-full relative z-10">
                  {/* Foto circular con borde blanco */}
                  <div className="relative mb-4">
                    <div className={`w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-500 ${
                      hoveredMember === member.id ? 'border-teal-400 shadow-teal-400/50' : ''
                    }`}>
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                    
                    {/* Anillo pulsante alrededor de la foto */}
                    {hoveredMember === member.id && (
                      <div className="absolute inset-0 rounded-full border-2 border-teal-400"
                        style={{ animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite' }}>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between w-full">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 tracking-wide uppercase">{member.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{member.title}</p>
                    </div>
                    
                    {/* Iconos de Redes Sociales */}
                    <div className="flex justify-center space-x-4 mt-auto">
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} target="_blank" rel="noreferrer" 
                          className="text-teal-400 hover:text-teal-300 transition-all duration-300 hover:scale-125 hover:rotate-12">
                          <Linkedin size={18} />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a href={member.social.twitter} target="_blank" rel="noreferrer" 
                          className="text-teal-400 hover:text-teal-300 transition-all duration-300 hover:scale-125 hover:rotate-12">
                          <Twitter size={18} />
                        </a>
                      )}
                      {member.social.instagram && (
                        <a href={member.social.instagram} target="_blank" rel="noreferrer" 
                          className="text-teal-400 hover:text-teal-300 transition-all duration-300 hover:scale-125 hover:rotate-12">
                          <Instagram size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      
        <div className="mt-16">
          <button className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-lime-400 to-green-400 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-lime-500 hover:to-green-500 transition-all duration-300 shadow-2xl hover:shadow-lime-400/50 uppercase tracking-wide transform hover:scale-105">
            JOIN OUR GROWING TEAM 
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> 
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}