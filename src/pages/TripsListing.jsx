import React, { useState, useEffect } from 'react';
import TripCard from '../components/TripCard';
import TripCardSkeleton from '../components/TripCardSkeleton';
import { Search, SlidersHorizontal } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';

const TripsListing = () => {
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState(location.state?.searchTerm || '');
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Optimization: Using a query with ordering if desired
        const tripsQuery = query(collection(db, "trips"), orderBy("name", "asc"));

        // Real-time listener using onSnapshot
        const unsubscribe = onSnapshot(tripsQuery, (snapshot) => {
            const tripsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTrips(tripsData);
            setLoading(false);
        }, (error) => {
            console.error("Error listening to trips:", error);
            setLoading(false);
        });

        // Cleanup listener on unmount
        return () => unsubscribe();
    }, []);

    const filteredTrips = trips.filter(trip =>
        trip.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.destination?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pt-24 pb-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-heading">Explore Destinations</h1>

                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative w-full md:max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search destinations, trips..."
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all shadow-sm font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="hidden md:flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-all">
                            <SlidersHorizontal className="w-5 h-5" />
                            Filters
                        </button>
                        <p className="text-slate-500 font-medium ml-auto">
                            {loading ? 'Searching...' : `Showing ${filteredTrips.length} results`}
                        </p>
                    </div>
                </header>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <TripCardSkeleton key={i} />
                        ))}
                    </div>
                ) : filteredTrips.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredTrips.map(trip => (
                            <TripCard key={trip.id} trip={trip} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <Search className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-800 mb-2 font-heading">No trips found</h3>
                        <p className="text-slate-500">Try adjusting your search to find what you're looking for.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripsListing;
