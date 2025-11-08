import React, { useState, useEffect } from 'react';
import { openCitaModal } from '../stores/citaModalStore';

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const line1 = "UNLEASH YOUR";
  const line2 = "POTENTIAL";

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gray-900 font-sans">
      <style>{`
        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(163, 230, 53, 0.5); }
          50% { box-shadow: 0 0 30px rgba(163, 230, 53, 0.8); }
        }
        @keyframes kenburns {
          0% {
            transform: scale(1.05) translate(0, 0);
          }
          100% {
            transform: scale(1.15) translate(-2%, 2%);
          }
        }
        
        .hero-button { animation: pulse-glow 2s ease-in-out infinite; }
        .hero-button:hover { animation: none; }
        
        .social-icon { transition: all 0.3s ease; }
        .social-icon:hover {
          transform: translateY(-5px) scale(1.1);
          filter: drop-shadow(0 0 10px rgba(163, 230, 53, 0.6));
        }

        .heading-text {
          background: linear-gradient(90deg, #ffffff 0%, #a6ef34 50%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .wave-text span {
          display: inline-block;
          animation: wave 0.6s ease-in-out;
        }

        @keyframes wave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop')",
          animation: isVisible ? 'fadeIn 1.5s ease-out forwards, kenburns 30s ease-in-out infinite alternate' : 'none'
        }}
        onError={(e) => { e.target.style.backgroundImage = "url('https://placehold.co/1920x1080/042f2e/ffffff?text=Gym+Session')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950 to-green-800 opacity-80"></div>
      </div>

      {/* Social Icons - Top Right */}
      <div 
        className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center space-x-3 md:space-x-4 z-20"
        style={{
            animation: isVisible ? 'slideInRight 0.8s ease-out forwards' : 'none'
        }}
      >
        <a href="#" className="social-icon text-white hover:text-lime-400">
          <FacebookIcon size={24} className="md:w-7" />
        </a>
        <a href="#" className="social-icon text-white hover:text-lime-400">
          <InstagramIcon size={24} className="md:w-7" />
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4 md:px-6 max-w-4xl mx-auto">
          
          {/* Main Heading with Wave Effect */}
          <h1 
            className="heading-text wave-text text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 uppercase tracking-tight leading-tight"
            style={{
                animation: isVisible ? 'slideInDown 0.8s ease-out forwards' : 'none'
            }}
          >
            <div className="mb-2">
              {line1.split("").map((char, index) => (
                <span 
                  key={`line1-${index}`}
                  style={{
                    animationDelay: `${index * 0.05}s`
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
            <div>
              {line2.split("").map((char, index) => (
                <span 
                  key={`line2-${index}`}
                  style={{
                    animationDelay: `${(line1.length + index) * 0.05}s`
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </h1>

          {/* Subheading */}
          <p 
            className="text-lg md:text-xl lg:text-2xl text-lime-400 font-semibold mb-8 md:mb-12 leading-relaxed"
            style={{
                animation: isVisible ? 'slideInUp 0.8s ease-out 0.2s forwards' : 'none',
                opacity: 0,
                animationFillMode: 'forwards'
            }}
          >
            Modern Kinesiology & Performance Training
          </p>

          {/* CTA Button */}
          <div
            style={{
                animation: isVisible ? 'slideInUp 0.8s ease-out 0.4s forwards' : 'none',
                opacity: 0,
                animationFillMode: 'forwards'
            }}
          >
            <button onClick={openCitaModal} className="hero-button bg-lime-400 text-gray-900 px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-4 rounded text-base md:text-lg font-bold uppercase hover:bg-lime-500 transition-all shadow-lg transform hover:scale-110 active:scale-95 duration-300 ">
              SCHEDULE A CONSULTATION
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}