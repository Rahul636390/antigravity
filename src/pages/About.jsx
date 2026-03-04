import React from 'react';
import { Target, Users, Globe, ShieldCheck, Heart } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2000"
                        alt="Beautiful Landscape"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6 animate-fade-in">
                        We Help You Explore <span className="text-primary-400">The Extraordinary</span>
                    </h1>
                    <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto font-medium">
                        TravelFlow is more than just a booking platform. We are your partner in creating memories that last a lifetime.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Our Mission</h2>
                            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                                At TravelFlow, our mission is to make the world accessible to everyone. We believe that travel has the power to transform lives, broaden perspectives, and foster understanding between cultures.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Safety First</h4>
                                        <p className="text-slate-500 text-sm">We ensure all our partners meet strict safety standards.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                                        <Heart className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Passionate Service</h4>
                                        <p className="text-slate-500 text-sm">Our team is dedicated to providing exceptional support.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000"
                                alt="Travelers"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-primary-600 rounded-2xl flex items-center justify-center text-white p-4 shadow-xl hidden lg:flex">
                                <p className="text-center font-bold text-sm">10+ Years of Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-heading text-slate-900 mb-4">Why Choose TravelFlow?</h2>
                        <div className="h-1.5 w-20 bg-primary-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                            <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <Globe className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Global Network</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Connect with thousands of destinations and experiences worldwide with our extensive network of partners.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group border-2 border-primary-100">
                            <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <Target className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Curated Experiences</h3>
                            <p className="text-slate-500 leading-relaxed">
                                We hand-pick every destination and activity to ensure you get the most authentic and high-quality experience.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                            <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Community First</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Join a community of travelers who share their stories and reviews to help you make informed decisions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-primary-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold mb-2">500+</div>
                            <div className="text-primary-300 text-sm uppercase tracking-wider">Destinations</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">12k+</div>
                            <div className="text-primary-300 text-sm uppercase tracking-wider">Happy Travelers</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">4.9/5</div>
                            <div className="text-primary-300 text-sm uppercase tracking-wider">Average Rating</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-2">24/7</div>
                            <div className="text-primary-300 text-sm uppercase tracking-wider">Customer Support</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
