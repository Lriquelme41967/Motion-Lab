import React from 'react';
import { Target, Lightbulb, Users, FlaskConical, Handshake, Award, ArrowRight, Sparkles } from 'lucide-react';
import { openCitaModal } from '../stores/citaModalStore';

export default function AboutSection() {
    return (
        <section id="about" className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-24 md:py-32 overflow-hidden">
            {/* Animated background gradient orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">

                {/* Premium Header */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-6 py-2 mb-6">
                        <Sparkles size={18} className="text-teal-400" />
                        <span className="text-sm font-semibold text-teal-300 uppercase tracking-wider">Discover Our Story</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-teal-300  to-teal-300 bg-clip-text text-transparent">
                        ABOUT US
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Our Commitment to Your Health & Performance Excellence
                    </p>
                </div>

                {/* Hero Card - Who We Are */}
                <div className="mb-20 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl">
                    <div className="grid md:grid-cols-2 gap-0">
                        {/* Text Content */}
                        <div className="p-10 md:p-14 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-2 text-teal-400 mb-6">
                                <div className="w-12 h-12 rounded-full bg-teal-500/20 flex items-center justify-center">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold">Who We Are</h3>
                            </div>

                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                At <span className="text-teal-300 font-semibold">MotionLab</span>, we believe in the transformative power of movement. Our elite team of kinesiologists delivers personalized, evidence-based programs meticulously designed to restore function, elevate performance, and enhance overall well-being.
                            </p>

                            <p className="text-gray-400 leading-relaxed mb-10">
                                We're not just healthcare providers—we're your partners in achieving peak physical performance and lasting wellness. Every step of your journey is guided by expertise, compassion, and cutting-edge science.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="/team"
                                    className="group flex items-center gap-2 bg-lime-500 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-lime-400 transition-all duration-300 shadow-lg hover:shadow-lime-500/50 hover:scale-105"
                                >
                                    Meet Our Team
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </a>

                                <button className="flex items-center gap-2 border-2 border-teal-400/50 text-teal-300 px-8 py-4 rounded-full font-bold hover:bg-teal-400/10 hover:border-teal-400 transition-all duration-300">
                                    <Lightbulb size={20} />
                                    Our Philosophy
                                </button>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative h-full min-h-[400px] md:min-h-[500px]">
                            <img
                                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
                                alt="MotionLab Professional Team"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
                                    <p className="text-white font-semibold text-lg mb-2">Excellence in Motion</p>
                                    <p className="text-gray-300 text-sm">Dedicated professionals committed to your success</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vision & Values Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-20">

                    {/* Our Vision */}
                    <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm rounded-3xl p-10 border border-slate-700/50 hover:border-teal-500/50 transition-all duration-500 group">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
                                <Target size={28} className="text-white" />
                            </div>
                            <h3 className="text-3xl font-bold text-teal-300">Our Vision</h3>
                        </div>

                        <div className="space-y-8">
                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover/item:bg-teal-500/20 transition-colors">
                                    <Target size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Restore & Elevate</h4>
                                    <p className="text-gray-400 leading-relaxed">Empowering your journey to full potential, transforming challenges into triumphs through personalized care.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover/item:bg-teal-500/20 transition-colors">
                                    <Lightbulb size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Innovate & Educate</h4>
                                    <p className="text-gray-400 leading-relaxed">Blending cutting-edge scientific insights with personalized care and continuous learning.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover/item:bg-teal-500/20 transition-colors">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Community & Wellness</h4>
                                    <p className="text-gray-400 leading-relaxed">Building a healthier, more active future together as a vibrant, supportive community.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Our Values */}
                    <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm rounded-3xl p-10 border border-slate-700/50 hover:border-lime-500/50 transition-all duration-500 group">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime-500 to-lime-600 flex items-center justify-center shadow-lg shadow-lime-500/30">
                                <Award size={28} className="text-slate-900" />
                            </div>
                            <h3 className="text-3xl font-bold text-lime-300">Our Values</h3>
                        </div>

                        <div className="space-y-8">
                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-lime-500/10 border border-lime-500/30 flex items-center justify-center text-lime-400 group-hover/item:bg-lime-500/20 transition-colors">
                                    <FlaskConical size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Evidence-Based</h4>
                                    <p className="text-gray-400 leading-relaxed">Our methods are backed by the latest scientific research for proven, effective treatments.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-lime-500/10 border border-lime-500/30 flex items-center justify-center text-lime-400 group-hover/item:bg-lime-500/20 transition-colors">
                                    <Handshake size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Empathy</h4>
                                    <p className="text-gray-400 leading-relaxed">We listen, understand, and tailor care to your unique journey, goals, and aspirations.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 group/item">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-lime-500/10 border border-lime-500/30 flex items-center justify-center text-lime-400 group-hover/item:bg-lime-500/20 transition-colors">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Excellence</h4>
                                    <p className="text-gray-400 leading-relaxed">Striving for the highest quality in every aspect of our service and your results.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium CTA - Subtle & Elegant */}
                <div className="relative overflow-hidden">
                    <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 overflow-hidden">
                        <div className="grid md:grid-cols-2 gap-0">
                            {/* Text Side */}
                            <div className="p-12 md:p-16 flex flex-col justify-center">
                                <div className="inline-flex items-center gap-2 text-teal-400 mb-6">
                                    <Sparkles size={20} />
                                    <span className="text-sm font-semibold uppercase tracking-wider">Start Today</span>
                                </div>
                                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                                    Ready to Transform Your Health?
                                </h3>
                                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                    Take the first step towards optimal performance. Our expert team is ready to create your personalized wellness journey.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <button
                                        onClick={openCitaModal}
                                        className="group inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-lime-500 text-slate-900 px-8 py-4 rounded-full font-bold text-base hover:from-teal-400 hover:to-lime-400 transition-all duration-300 shadow-lg hover:shadow-teal-500/50 hover:scale-105"
                                    >
                                        SCHEDULE CONSULTATION
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="inline-flex items-center gap-2 border-2 border-slate-600 text-gray-300 px-8 py-4 rounded-full font-semibold hover:bg-slate-700/50 hover:border-slate-500 transition-all duration-300">
                                        Learn More
                                    </button>
                                </div>
                            </div>

                            {/* Image Side */}
                            <div className="relative h-full min-h-[350px] md:min-h-[400px]">
                                <img
                                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                                    alt="Professional Consultation"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/50 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}