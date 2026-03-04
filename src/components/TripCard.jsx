import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star } from 'lucide-react';

const TripCard = ({ trip }) => {
    return (
        <Link
            to={`/trip/${trip.id}`}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-slate-100"
        >
            <div className="relative h-56 overflow-hidden">
                <img
                    src={trip.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'}
                    alt={trip.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        {trip.duration}
                    </span>
                </div>
                <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
                        Details
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-1 text-primary-600 text-xs font-bold uppercase tracking-wider">
                        <MapPin className="w-3 h-3" />
                        {trip.destination}
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 text-sm">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-bold">{trip.rating || '4.9'}</span>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors font-heading">
                    {trip.name}
                </h3>

                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-50">
                    <div>
                        <span className="text-slate-400 text-xs block font-medium">Price per person</span>
                        <span className="text-xl font-bold text-slate-900 font-heading">${trip.price}</span>
                    </div>
                    <div className="text-slate-500 flex items-center gap-1 text-sm font-medium">
                        <Clock className="w-4 h-4" />
                        {trip.duration}
                    </div>
                </div>
            </div>
        </Link>
    );
};

// Memoize component to prevent unnecessary re-renders
export default memo(TripCard);
