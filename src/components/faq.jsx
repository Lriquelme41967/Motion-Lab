import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Mail, Phone, Clock } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); 
  const [isFaqVisible, setIsFaqVisible] = useState(false);
  const faqSectionRef = useRef(null);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const contactSectionRef = useRef(null);

  useEffect(() => {
    const faqObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsFaqVisible(true);
          faqObserver.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );
    if (faqSectionRef.current) {
      faqObserver.observe(faqSectionRef.current);
    }
    return () => {
      if (faqSectionRef.current) {
        faqObserver.unobserve(faqSectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsContactVisible(true);
          contactObserver.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );
    if (contactSectionRef.current) {
      contactObserver.observe(contactSectionRef.current);
    }
    return () => {
      if (contactSectionRef.current) {
        contactObserver.unobserve(contactSectionRef.current);
      }
    };
  }, []);

  const faqData = [
    { question: "What should I expect on my first visit?", answer: "During your first visit, we'll conduct a comprehensive assessment of your condition, medical history, and movement patterns. Our kinesiologist will create a personalized treatment plan tailored to restore function from injury and help you achieve your personal goals.", category: "Getting Started" },
    { question: "Do I need a doctor's referral?", answer: "While a doctor's referral is not required for most kinesiology services, having one can be beneficial for insurance coverage purposes. We recommend checking with your insurance provider to understand your specific coverage requirements.", category: "Getting Started" },
    { question: "How long is a typical session?", answer: "A typical session lasts between 45 to 60 minutes, depending on your specific condition and the treatment plan. Initial assessments may take longer (60-90 minutes) as we gather comprehensive information.", category: "Treatment" },
    { question: "What should I wear to my appointment?", answer: "Wear comfortable, loose-fitting athletic clothing that allows easy movement. We recommend avoiding jeans or restrictive clothing. Bring clean athletic shoes if your session involves movement analysis or exercise.", category: "Treatment" },
    { question: "Are your services covered by insurance?", answer: "Many extended health insurance plans cover kinesiology services. Coverage varies by provider and plan. We recommend contacting your insurance company to verify your benefits before your first visit.", category: "Insurance & Billing" },
    { question: "What is your rehabilitation program like?", answer: "Our rehabilitation programs are evidence-based and tailored to suit your individual needs and goals. We combine manual therapy, therapeutic exercises, movement education, and progressive training.", category: "Treatment" },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <section 
        id="FAQ" 
        ref={faqSectionRef}
        className="relative bg-slate-900 text-gray-300 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.1),transparent_40%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(20,184,166,0.1),transparent_40%)]"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isFaqVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-500/30 px-4 py-2 rounded-full mb-6">
              <span className="text-emerald-300 font-semibold text-sm uppercase tracking-widest">Help Center</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
              Frequently Asked Questions
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className={`lg:col-span-2 space-y-4 transition-all duration-1000 delay-200 ${isFaqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              {faqData.map((item, index) => (
                <div key={index} className={`rounded-xl transition-all duration-300 overflow-hidden border ${ openIndex === index ? 'bg-slate-800 border-emerald-500/50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'}`}>
                  <button onClick={() => toggleFAQ(index)} className="w-full flex items-center justify-between p-6 text-left group">
                    <h3 className={`text-lg font-semibold transition-colors ${openIndex === index ? 'text-emerald-400' : 'text-white'}`}>{item.question}</h3>
                    <div className="flex-shrink-0 ml-4"><ChevronDown className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-emerald-400' : 'rotate-0'}`} /></div>
                  </button>
                  <div className={`transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[500px]' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 pt-2 border-t border-slate-700/50 mx-6">
                      <p className="text-gray-400 text-base leading-relaxed pt-4">{item.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={`transition-all duration-1000 delay-300 ${isFaqVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 sticky top-28">
                <h3 className="text-2xl font-bold text-white mb-4">Can't find an answer?</h3>
                <p className="text-gray-400 mb-8">We're here to help. Reach out directly for any questions or to schedule your initial consultation.</p>
                <div className="space-y-6">
                  <a href="tel:+15551234567" className="flex items-center gap-4 group">
                    <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-500/30 group-hover:border-emerald-500/60 transition-colors"><Phone className="w-6 h-6 text-emerald-400" /></div>
                    <div><span className="text-sm text-gray-400">Call Us</span><p className="font-semibold text-white group-hover:text-emerald-400 transition-colors">(555) 123-4567</p></div>
                  </a>
                  <a href="mailto:info@kinesiology.com" className="flex items-center gap-4 group">
                    <div className="bg-emerald-900/50 p-3 rounded-lg border border-emerald-500/30 group-hover:border-emerald-500/60 transition-colors"><Mail className="w-6 h-6 text-emerald-400" /></div>
                    <div><span className="text-sm text-gray-400">Email Us</span><p className="font-semibold text-white group-hover:text-emerald-400 transition-colors">info@kinesiology.com</p></div>
                  </a>
                </div>
                <div className="mt-10 border-t border-slate-700 pt-8">
                  <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20" onClick={openCitaModal}>Schedule a Consultation</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section 
        id="contact" 
        ref={contactSectionRef}
        className="relative bg-slate-900 text-gray-300 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,transparent,transparent)]"></div>
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(16,185,129,0.1),transparent_40%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(20,184,166,0.1),transparent_40%)]"></div>
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isContactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">Connect With Us</h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">Your journey to better health starts with a conversation. We're ready to listen.</p>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
          </div>
          <div className={`relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-900/20 transition-all duration-1000 delay-200 ${isContactVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-105" style={{ backgroundImage: "url('/question.jpg')", filter: "brightness(0.8)" }}>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-teal-800/80 to-emerald-900/50"></div>
            </div>
            <div className="relative z-10 p-8 sm:p-12">
              <div className="text-center sm:text-left mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">Still have questions?</h2>
                <div className="w-20 h-1 bg-teal-400 mb-4 mx-auto sm:mx-0"></div>
                <p className="text-white/90 text-lg max-w-2xl">We're here to help! Reach out directly or schedule a consultation.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
                <a href="tel:+15551234567" className="bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-2xl p-6 text-center transition-all duration-300 border border-white/20 group transform hover:-translate-y-1">
                  <Phone className="w-10 h-10 text-white group-hover:text-teal-300 transition-colors mx-auto mb-3" strokeWidth={1.5} />
                  <h3 className="font-bold text-white text-lg">Call Us Today</h3>
                  <p className="text-white/80 text-sm">(555) 123-4567</p>
                </a>
                <a href="mailto:info@kinesiology.com" className="bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-2xl p-6 text-center transition-all duration-300 border border-white/20 group transform hover:-translate-y-1">
                  <Mail className="w-10 h-10 text-white group-hover:text-teal-300 transition-colors mx-auto mb-3" strokeWidth={1.5} />
                  <h3 className="font-bold text-white text-lg">Send an Email</h3>
                  <p className="text-white/80 text-sm">info@kinesiology.com</p>
                </a>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20 sm:col-span-2 lg:col-span-1">
                  <Clock className="w-10 h-10 text-white mx-auto mb-3" strokeWidth={1.5} />
                  <h3 className="font-bold text-white text-lg">Our Hours</h3>
                  <p className="text-white/80 text-sm">Mon-Fri: 8 AM - 6 PM</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={openCitaModal} className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl shadow-emerald-500/20 uppercase tracking-wide">Schedule a Consultation</button>
                <button className="bg-transparent border-2 border-teal-400 text-white hover:bg-teal-400/20 font-bold py-3 px-8 rounded-full transition-all duration-300 uppercase tracking-wide">Contact Us</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .bg-grid-slate-800 {
            background-image: linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px);
            background-size: 4rem 4rem;
            opacity: 0.05;
        }
      `}</style>
    </>
  );
}