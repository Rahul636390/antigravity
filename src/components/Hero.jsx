import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (query.trim()) {
            navigate('/trips', { state: { searchTerm: query.trim() } });
        } else {
            navigate('/trips');
        }
    };

    return (
        <div className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80")',
                }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="relative z-10 max-w-4xl w-full px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
                    Discover <span className="text-primary-400">unforgettable</span> journeys
                </h1>
                <p className="text-lg md:text-xl text-slate-100 mb-10 max-w-2xl mx-auto drop-shadow-md">
                    Explore the world's most beautiful destinations and create memories that will last a lifetime.
                </p>

                <div className="bg-white/95 backdrop-blur-sm p-4 md:p-6 rounded-3xl shadow-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative w-full">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Where do you want to go?"
                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all text-slate-800 font-medium"
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        className="w-full md:w-auto bg-primary-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all active:scale-95 shadow-xl shadow-primary-600/30 whitespace-nowrap"
                    >
                        <Search className="w-5 h-5" />
                        Search
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
