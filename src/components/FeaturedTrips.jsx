import React, { useState, useEffect } from 'react';
import TripCard from './TripCard';
import TripCardSkeleton from './TripCardSkeleton';
import { MoveRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, query, limit, onSnapshot } from 'firebase/firestore';

const FeaturedTrips = () => {
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, "trips"), limit(3));

        // Real-time listener for featured trips
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const trips = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setFeatured(trips);
            setLoading(false);
        }, (error) => {
            console.error("Error listening to featured trips:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-heading">Featured Trips</h2>
                    <p className="text-slate-500 max-w-lg">
                        Our most popular hand-picked destinations for your next escape. Discover the world's hidden gems.
                    </p>
                </div>
                <Link
                    to="/trips"
                    className="hidden md:flex items-center gap-2 text-primary-600 font-bold hover:gap-3 transition-all"
                >
                    View all trips <MoveRight className="w-5 h-5" />
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <TripCardSkeleton key={i} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.map(trip => (
                        <TripCard key={trip.id} trip={trip} />
                    ))}
                </div>
            )}

            <div className="mt-12 text-center md:hidden">
                <Link
                    to="/trips"
                    className="inline-flex items-center gap-2 bg-slate-100 text-slate-800 px-6 py-3 rounded-full font-bold hover:bg-slate-200 transition-all font-heading"
                >
                    View all trips <MoveRight className="w-5 h-5" />
                </Link>
            </div>
        </section>
    );
};

export default FeaturedTrips;
