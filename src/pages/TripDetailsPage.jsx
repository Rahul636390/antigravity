import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Clock, Calendar, Users, CheckCircle, ArrowLeft, Star } from 'lucide-react';
import TripDetailsSkeleton from '../components/TripDetailsSkeleton';
import { db } from '../firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';

const TripDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Real-time listener for a single trip
        const tripRef = doc(db, "trips", id);
        const unsubscribe = onSnapshot(tripRef, (docSnap) => {
            if (docSnap.exists()) {
                setTrip({ id: docSnap.id, ...docSnap.data() });
            } else {
                console.error("No such trip!");
                setTrip(null);
            }
            setLoading(false);
        }, (error) => {
            console.error("Error listening to trip details:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [id]);

    if (loading) {
        return <TripDetailsSkeleton />;
    }

    if (!trip) {
        return (
            <div className="pt-24 text-center">
                <h2 className="text-2xl font-bold text-slate-800 font-heading">Trip not found</h2>
                <Link to="/trips" className="text-primary-600 hover:underline mt-4 inline-block font-medium">View all destinations</Link>
            </div>
        );
    }

    return (
        <div className="pt-16 pb-32">
            {/* Hero Banner */}
            <div className="relative h-[50vh] min-h-[400px] w-full">
                <img
                    src={trip.image}
                    alt={trip.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute top-8 left-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-all border border-white/20"
                    >
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                </div>
                <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-center gap-2 text-primary-400 font-bold uppercase tracking-wider mb-4">
                        <MapPin className="w-5 h-5" />
                        {trip.destination}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg font-heading">{trip.name}</h1>
                    <div className="flex flex-wrap gap-6 text-white/90">
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary-400" />
                            <span>{trip.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-amber-500 fill-current" />
                            <span>{trip.rating} ({trip.reviews} Reviews)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-primary-400" />
                            <span>Max 15 Persons</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 font-heading">About this trip</h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            {trip.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-heading">What's Included</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {trip.highlights?.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                    <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </div>
                            ))}
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                                <span className="text-slate-700 font-medium">Professional Tour Guide</span>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                                <span className="text-slate-700 font-medium">Accommodation & Breakfast</span>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Itinerary</h2>
                        <div className="space-y-6">
                            {[1, 2, 3].map(day => (
                                <div key={day} className="flex gap-6">
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold relative z-10 font-heading">
                                            {day}
                                        </div>
                                        {day !== 3 && <div className="w-0.5 h-full bg-slate-200 -mt-0.5"></div>}
                                    </div>
                                    <div className="pb-8">
                                        <h4 className="text-xl font-bold text-slate-800 mb-2 font-heading">Day {day}: Exploring the Highlights</h4>
                                        <p className="text-slate-600">
                                            Start your journey with a deep dive into the local culture. Visit iconic landmarks and enjoy authentic meals at hand-picked restaurants.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar info */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-6">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-slate-500 font-medium">Price per person</span>
                            <span className="text-4xl font-extrabold text-slate-900 font-heading">${trip.price}</span>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-slate-700">
                                <Calendar className="w-5 h-5 text-primary-600" />
                                <span className="font-medium">Available: March - October</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-700">
                                <Clock className="w-5 h-5 text-primary-600" />
                                <span className="font-medium">Full Duration: {trip.duration}</span>
                            </div>
                        </div>

                        <Link
                            to={`/booking/${trip.id}`}
                            className="block w-full text-center bg-primary-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30 active:scale-95 font-heading"
                        >
                            Book Now
                        </Link>

                        <p className="text-center text-xs text-slate-400">
                            * Rates increase by 15% during peak season
                        </p>
                    </div>
                </div>
            </div>

            {/* Floating Book Button for Mobile */}
            <div className="fixed bottom-6 right-6 lg:hidden z-40">
                <Link
                    to={`/booking/${trip.id}`}
                    className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold shadow-2xl shadow-primary-600/50 flex items-center gap-2 active:scale-95 font-heading"
                >
                    Book Tickets
                </Link>
            </div>
        </div>
    );
};

export default TripDetailsPage;
