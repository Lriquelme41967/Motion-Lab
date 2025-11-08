import { ArrowRight, CheckCircle,CalendarCheck } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { openCitaModal } from '../stores/citaModalStore';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState([false, false, false, false]);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          sectionObserver.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      sectionObserver.observe(sectionRef.current);
    }

    // Observer para las tarjetas con la animación original
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target);
            if (index !== -1) {
              setTimeout(() => {
                setCardsVisible(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
                cardObserver.unobserve(entry.target);
              }, index * 150); 
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      sectionObserver.disconnect();
      cardObserver.disconnect();
    };
  }, []);

  const services = [
    { id: 1, title: "Rehabilitation Programs", description: "Restore function after injuries and achieve your personal goals.", image: "/reabilitacion.jpg", link: "/rehabilitation" },
    { id: 2, title: "Elite Athlete Programs", description: "Enhance athletic potential and build sustainable strength.", image: "/training.jpg", link: "/training" },
    { id: 3, title: "Chronic Pain Management", description: "Address root causes and achieve lasting relief through movement.", image: "/pain.jpg", link: "/pain" },
    { id: 4, title: "Ergonomic Assessments", description: "Optimize your workplace setup for long-term comfort and health.", image: "/ergo.jpg", link: "/ergo" },
  ];
  
  const whyChooseUs = [
    { text: "Personalized treatment plans tailored to you." },
    { text: "State-of-the-art technology and techniques." },
    { text: "Certified specialists with years of experience." },
    { text: "A holistic approach to wellness and recovery." },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-900 text-gray-200 py-24 md:py-32 px-4 md:px-6 lg:px-8"
    >
      {/* Fondo Sofisticado Oscuro */}
      <div className="absolute inset-0 bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.15),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(20,184,166,0.15),transparent_40%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20 md:mb-24">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-500/30 px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-300 font-semibold text-sm">Excellence in Kinesiology</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              Transform Your
              <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Health & Performance
              </span>
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed">
              Evidence-based kinesiology programs designed to optimize your physical health, enhance performance, and achieve lasting wellness.
            </p>
          </div>
          <div className={`bg-slate-800/50 border border-slate-700 rounded-2xl p-6 sm:p-8 backdrop-blur-sm transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
             <h2 className="text-2xl font-bold text-white mb-5">Why Partner With Us?</h2>
             <ul className="space-y-4">
                {whyChooseUs.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">{item.text}</span>
                    </li>
                ))}
             </ul>
          </div>
        </div>

        {/* Título de la Grilla de Servicios */}
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Our Core Services</h2>
            <div className="mt-3 w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
        </div>

        {/* Grilla de Servicios (ahora con 4 columnas en pantallas grandes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              ref={el => cardsRef.current[index] = el}
              className={`group relative h-[380px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-emerald-500/20 border border-slate-700 transform transition-all duration-700 hover:scale-[1.02] ${
                cardsVisible[index] ? 'opacity-100 translate-x-0' : `opacity-0 ${index % 2 === 0 ? '-translate-x-20' : 'translate-x-20'}`
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-800/85 to-gray-900/90 group-hover:from-emerald-900/85 group-hover:via-teal-900/80 group-hover:to-gray-900/85 transition-all duration-500" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full opacity-50"></div>
              <div className="relative h-full flex flex-col justify-end p-6">
                <div className="transform transition-all duration-500 group-hover:-translate-y-1">
                  <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mb-4 rounded-full"></div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-5 opacity-95 group-hover:opacity-100 transition-opacity duration-300">
                    {service.description}
                  </p>
                  <div className="transform transition-all duration-500 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <a
                      href={service.link || '#'}
                      className="inline-flex items-center gap-2 bg-white hover:bg-emerald-500 text-gray-900 hover:text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                    >
                      Learn More
                      <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
     <button
  onClick={openCitaModal}
  className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 group"
  style={{
    animation: isVisible
      ? 'slideInRight 0.6s ease-out 1.2s both'
      : 'none',
  }}
>
  <div className="absolute -inset-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-40 blur-2xl transition-all duration-500"></div>

  <div className="relative bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:via-emerald-500 hover:to-teal-500 rounded-2xl shadow-2xl hover:shadow-emerald-500/60 transition-all duration-400 overflow-hidden transform group-hover:scale-105">
    
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-60"></div>

    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-2 right-2 w-20 h-20 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:8px_8px]"></div>
      <div className="absolute bottom-2 left-2 w-16 h-16 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[length:6px_6px]"></div>
    </div>
    <div className="relative px-5 py-3 md:px-6 md:py-4 flex items-center gap-3 md:gap-4">
      <div className="relative w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-white/90 via-emerald-50 to-teal-50 rounded-xl flex items-center justify-center shadow-lg border border-white/30 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent"></div>
        
        <CalendarCheck 
          className="relative w-6 h-6 md:w-7 md:h-7 text-emerald-600 transition-all duration-300 transform group-hover:scale-110" 
          strokeWidth={2.5} 
        />
      </div>

      {/* Texto */}
      <div className="text-left pr-2">
        <div className="text-xs font-bold text-white/90 uppercase tracking-[0.15em] leading-tight mb-1 group-hover:text-white transition-colors duration-300 drop-shadow-sm">
          Book Now
        </div>
        <div className="text-sm md:text-base font-extrabold flex items-center gap-2">
          <span className="text-white drop-shadow-lg">
          A Consultation
          </span>
          <ArrowRight size={18} className="text-white/90 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white drop-shadow-sm" strokeWidth={3} />
        </div>
      </div>
    </div>

    {/* Indicador de pulso (Ahora el único en estado de reposo) */}
    <div className="absolute top-3 right-3 md:top-4 md:right-4">
      <div className="relative">
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white rounded-full shadow-lg"></div>
        <div className="absolute inset-0 w-2.5 h-2.5 md:w-3 md:h-3 bg-white/80 rounded-full animate-ping"></div>
      </div>
    </div>

    {/* Borde inferior sutil (Mantenido) */}
    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 opacity-50"></div>
  </div>
</button>
      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(100px); } to { opacity: 1; transform: translateX(0); } }
        .bg-grid-slate-800 {
            background-image: linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px);
            background-size: 4rem 4rem;
            opacity: 0.05;
        }
      `}</style>
    </section>
  );
}