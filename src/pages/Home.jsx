import React from 'react';
import Hero from '../components/Hero';
import FeaturedTrips from '../components/FeaturedTrips';
import { ShieldCheck, Map, Smartphone, Heart } from 'lucide-react';

const Home = () => {
    const stats = [
        { icon: <Map className="w-8 h-8 text-primary-600" />, title: '500+', desc: 'Destinations' },
        { icon: <ShieldCheck className="w-8 h-8 text-primary-600" />, title: '100%', desc: 'Safe Travel' },
        { icon: <Smartphone className="w-8 h-8 text-primary-600" />, title: '24/7', desc: 'Support' },
        { icon: <Heart className="w-8 h-8 text-primary-600" />, title: '10k+', desc: 'Happy Travelers' },
    ];

    return (
        <div className="pt-16">
            <Hero />

            {/* Stats / Why Us */}
            <section className="bg-slate-50 py-16">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            {stat.icon}
                            <h3 className="text-2xl font-bold text-slate-900 mt-4">{stat.title}</h3>
                            <p className="text-slate-500 font-medium">{stat.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <FeaturedTrips />

            {/* Newsletter / CTA */}
            <section className="py-20 px-4">
                <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative min-h-[400px] flex items-center">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80")' }}
                    >
                        <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[2px]"></div>
                    </div>

                    <div className="relative z-10 w-full text-center p-8 md:p-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your next adventure?</h2>
                        <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                            Subscribe to our newsletter and get exclusive travel deals sent directly to your inbox.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-grow bg-white px-6 py-4 rounded-xl focus:outline-none text-slate-800"
                            />
                            <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-xl shadow-primary-900/20">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
