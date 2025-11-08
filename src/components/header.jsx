import React, { useState, useEffect } from 'react';
import { Menu, Linkedin, Twitter, Instagram, X, ChevronDown } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

export default function Header() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Efecto para hacer el header sticky
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { id: 1, title: "Rehabilitation Programs", description: "Restore function after injuries and achieve your personal goals.", image: "/reabilitacion.jpg", link: "/rehabilitation" },
    { id: 2, title: "Performance Training", description: "Enhance athletic potential and build sustainable strength.", image: "/training.jpg", link: "/training" },
    { id: 3, title: "Chronic Pain Management", description: "Address the root causes and achieve lasting relief through movement", image: "/pain.jpg", link: "/pain" },
    { id: 4, title: "Ergonomic Assessments", description: "Optimize your workplace setup for long-term comfort", image: "/ergo.jpg", link: "/ergo" },
  ];

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'SERVICES', href: '/#services', hasDropdown: true },
    { name: 'FAQ', href: '/#FAQ' },
    { name: 'CONTACT', href: '/#contact' },
  ];

  return (
    <header className={`bg-gray-800 text-white h-24 fixed z-50 transition-all duration-300 ${
      isScrolled 
        ? 'fixed top-0 left-0 right-0 shadow-2xl bg-gray-800/95 backdrop-blur-sm' 
        : 'relative'
    }`}>
      <style>{`
        /* Tus estilos se mantienen exactamente igual */
        @keyframes slideInDown {
        Excellence in Kinesiology
        Transform Your
        Health & Performance
        Evidence-based kinesiology programs designed to optimize your physical health, enhance performance, and achieve lasting wellness.
        
        Why Partner With Us?
        Personalized treatment plans tailored to you.
        State-of-the-art technology and techniques.
        Certified specialists with years of experience.
        A holistic approach to wellness and recovery.
        Our Core Services
        Rehabilitation Programs
        Restore function after injuries and achieve your personal goals.
        
        Learn More
        Performance Training
        Enhance athletic potential and build sustainable strength.
        
        Learn More
        Chronic Pain
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideDownMobile {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mobile-menu { animation: slideDownMobile 0.4s ease-out forwards; }

        .nav-link {
          position: relative;
          transition: color 0.3s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #22d3ee;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: #22d3ee;
        }
        .social-icon {
          transition: color 0.3s ease, transform 0.3s ease;
        }
        .social-icon:hover {
          color: #22d3ee;
          transform: scale(1.15);
        }
        
        .service-card {
          transform: translateY(0);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .service-card:hover {
          transform: translateY(-8px);
        }
      `}</style>

      <div className="container mx-auto px-6 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo - Se mantiene igual */}
          <div
            className="flex items-center space-x-3"
            style={{ animation: isVisible ? 'slideInLeft 0.6s ease-out' : 'none' }}
          >
            <img
              src="/logo.png"
              alt="Motion Lab Logo"
              style={{ height: '220px' }}
              className="w-auto logo-bounce"
            />
          </div>

          {/* Desktop Navigation - SE MANTIENE EXACTAMENTE IGUAL */}
          <div
            className="hidden md:flex relative items-center"
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <nav className="flex items-center space-x-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center h-24"
                  onMouseEnter={() => item.hasDropdown && setIsServicesOpen(true)}
                >
                  <a
                    href={item.href}
                    className="nav-link flex items-center gap-1"
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown size={16} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                    )}
                  </a>
                </div>
              ))}
            </nav>
            {isServicesOpen && (
              <div
                className={`absolute top-full z-40 transition-all duration-300 ease-out ${
                  isServicesOpen ? 'opacity-100' : 'opacity-0 -translate-y-2 pointer-events-none'
                } w-[80vw] max-w-7xl left-1/2 -translate-x-1/2 pt-2`}
              >
                  <div className="bg-slate-900/98 backdrop-blur-sm rounded-lg shadow-2xl border border-gray-800 px-12 py-10 mx-auto">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-teal-400 mb-3 tracking-wide">SERVICES</h3>
                      <div className="w-20 h-1 bg-teal-400 mx-auto rounded-full"></div>
                    </div>

                    <div className="flex gap-7 items-start">
                      <div className="grid grid-cols-4 gap-6 flex-1">
                        {services.map((service) => (
                          <a key={service.id} href={service.link || '#services'} className="service-card group relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl" style={{ aspectRatio: '3/4' }}>
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }} />
                            <div className="absolute inset-0 bg-gradient-to-b from-slate-700/50 via-slate-800/70 to-slate-900/95" />
                            <div className="relative h-full flex flex-col justify-end p-6">
                              <div className="w-14 h-1 bg-teal-400 mb-3 rounded-full"></div>
                              <h4 className="text-lg font-bold text-white mb-2 leading-tight">{service.title}</h4>
                              <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                            </div>
                          </a>
                        ))}
                      </div>

                      {/* Right CTA Section - EXACTAMENTE COMO LO TENÍAS */}
                      <div className="flex flex-col justify-center items-center rounded-lg px-10 py-8 min-w-[240px]">
                        <h4 className="text-xl font-bold text-white mb-5 text-center leading-tight">¿Ready to<br />begin?</h4>
                        {/* <-- CAMBIO 2: Añadido onClick para abrir modal y cerrar dropdown --> */}
                        <button 
                          className="bg-gradient-to-r from-lime-400 to-lime-500 text-gray-900 px-7 py-3.5 rounded-lg font-bold hover:from-lime-500 hover:to-lime-600 transition-all duration-300 shadow-lg hover:shadow-lime-500/50 hover:scale-105 text-sm uppercase whitespace-nowrap"
                          onClick={() => {
                            setIsServicesOpen(false); 
                            openCitaModal();           
                          }}
                        >
                          AGEND A CONSULT
                        </button>
                      </div>
                    </div>
                  </div>
              </div>
            )}
          </div>

          {/* CTA + Social Icons + Mobile Button */}
          <div className="flex items-center space-x-5">
            {/* Social Icons Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
                <Instagram size={20} />
              </a>
            </div>
            {/* CTA */}
            {/* <-- CAMBIO 3: Añadido onClick para abrir modal --> */}
            <button 
              className="cta-button bg-teal-400 text-gray-900 px-6 py-2 rounded font-semibold hover:bg-teal-500 transition text-sm"
              onClick={openCitaModal}
            >
              SCHEDULE A CONSULTATION
            </button>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden transition-transform duration-300 hover:scale-110"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - NUEVA VERSIÓN MÓVIL */}
      {isMobileMenuOpen && (
        <div className="mobile-menu md:hidden absolute top-24 left-0 right-0 bg-gray-900/98 backdrop-blur-sm shadow-2xl z-50 px-6 py-6 border-t border-gray-700">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <div key={item.name} className="border-b border-gray-700 last:border-b-0">
                {item.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                      className="w-full text-left py-4 px-4 flex items-center justify-between text-lg font-medium hover:text-teal-400 transition-colors duration-300"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-300 ${
                          isMobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    
                    {/* Mobile Services Dropdown */}
                    {isMobileServicesOpen && (
                      <div className="bg-gray-800/80 rounded-lg mx-4 mb-4 mt-2 overflow-hidden">
                        <div className="p-4">
                          <h4 className="text-teal-400 font-bold text-lg mb-4 text-center">OUR SERVICES</h4>
                          <div className="space-y-4">
                            {services.map((service) => (
                              <a
                                key={service.id}
                                href={service.link}
                                className="block p-4 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 transition-colors duration-300"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <h5 className="text-white font-semibold text-base mb-2">{service.title}</h5>
                                <p className="text-gray-300 text-sm">{service.description}</p>
                              </a>
                            ))}
                          </div>
                          
                          {/* Mobile CTA Button */}
                          
                          <button
                            className="w-full bg-gradient-to-r from-lime-400 to-lime-500 text-gray-900 py-3 rounded-lg font-bold mt-6 hover:from-lime-500 hover:to-lime-600 transition-all duration-300 shadow-lg"
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              openCitaModal();           
                            }}
                          >
                            AGEND A CONSULT
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="block py-4 px-4 text-lg font-medium hover:text-teal-400 transition-colors duration-300"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
            
            {/* Mobile Social Icons */}
            <div className="flex justify-center space-x-6 pt-6 border-t border-gray-700 mt-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon p-2">
                <Linkedin size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon p-2">
                <Twitter size={24} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon p-2">
                <Instagram size={24} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}