import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-cover bg-center text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/97 via-gray-900/95 to-slate-800/97"></div>
      </div>

      {/* Container for all content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-16">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">

          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo1.png" 
                alt="Motion Lab Logo" 
                className="h-16 w-auto" 
              />
              <span className="text-xl font-bold tracking-wide">MOTION LAB</span>
            </div>
            <h3 className="text-base font-semibold text-emerald-400 mb-3">
              Modern Kinesiology & Performance Training
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-sm">
              Unleash your potential with our expert kinesiology and performance training programs.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:5551234667" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors text-sm group">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-emerald-400/10 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>(555) 123-4667</span>
              </a>
              <a href="mailto:info@motionlab.com" className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors text-sm group">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-emerald-400/10 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>info@motionlab.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-300 text-sm">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="leading-relaxed">4701 S Washington St<br />Englewood, CO 80113</span>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold mb-6 text-white uppercase tracking-wider">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="/rehabilitation" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Rehabilitation
                </a>
              </li>
              <li>
                <a href="/training" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Performance Training
                </a>
              </li>
              <li>
                <a href="/pain" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Pain Management
                </a>
              </li>
              <li>
                <a href="/ergo" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Ergonomic Assessments
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold mb-6 text-white uppercase tracking-wider">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="aboutus" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  FAQ
                </a>
              </li>
              <li>
                <a href="team" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Meet Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CTA & Map */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-bold mb-2 text-white">Ready to Get Started?</h3>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                Book a free introductory consultation today.
              </p>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25 text-sm uppercase tracking-wide">
                Schedule Now
              </button>
            </div>
            
            {/* Map */}
            <div className="relative rounded-xl overflow-hidden border border-white/20 shadow-2xl h-48 group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
              <div className="absolute top-3 left-3 z-20 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                <p className="text-white text-xs font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  Our Location
                </p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3071.785390774013!2d-104.9836546235999!3d39.63181827156999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c870a2c53147d%3A0x7d6c6a4958169820!2s4701%20S%20Washington%20St%2C%20Englewood%2C%20CO%2080113%2C%20USA!5e0!3m2!1sen!2scl!4v1729162445899!5m2!1sen!2scl"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Motion Lab Location"
                className="brightness-90 contrast-110 saturate-110 hover:brightness-100 hover:saturate-125 transition-all duration-700"
              ></iframe>
              <div className="absolute bottom-3 right-3 z-20 bg-black/70 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/10">
                <a 
                  href="https://maps.google.com/?q=4701+S+Washington+St,+Englewood,+CO+80113" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-400 text-xs font-semibold hover:text-emerald-300 transition-colors flex items-center gap-1"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="text-gray-400 text-xs">
              © 2025 <span className="font-semibold text-white">MOTION LAB</span>. All Rights Reserved.
            </p>
            <div className="flex gap-4 text-xs">
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</a>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-xs mr-2">Follow Us</span>
            <a href="#" className="w-9 h-9 border border-white/20 rounded-lg flex items-center justify-center hover:bg-emerald-400/10 hover:border-emerald-400 transition-all duration-300 group">
              <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transition-colors" />
            </a>
            <a href="#" className="w-9 h-9 border border-white/20 rounded-lg flex items-center justify-center hover:bg-emerald-400/10 hover:border-emerald-400 transition-all duration-300 group">
              <Instagram className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transition-colors" />
            </a>
            <a href="#" className="w-9 h-9 border border-white/20 rounded-lg flex items-center justify-center hover:bg-emerald-400/10 hover:border-emerald-400 transition-all duration-300 group">
              <Facebook className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;