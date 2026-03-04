import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { Briefcase, Calendar, Users, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Skeleton from '../components/Skeleton';
import BookingCardSkeleton from '../components/BookingCardSkeleton';

const BookingHistory = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }

        // Guard: user must have a valid id to query Firestore
        const userId = user.id || user.uid;
        if (!userId) {
            setError('Session error: please log out and log in again.');
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, "bookings"),
            where("userId", "==", userId)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const bookingsData = snapshot.docs
                .map(doc => ({ id: doc.id, ...doc.data() }))
                .sort((a, b) => {
                    const timeA = a.createdAt?.toMillis?.() ?? 0;
                    const timeB = b.createdAt?.toMillis?.() ?? 0;
                    return timeB - timeA;
                });
            setBookings(bookingsData);
            setLoading(false);
        }, (err) => {
            console.error("Error fetching bookings:", err);
            setError('Failed to load bookings. Please try again.');
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    if (loading) {
        return (
            <div className="pt-24 pb-20 min-h-screen bg-slate-50">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                        <div>
                            <Skeleton className="w-48 h-8 mb-2" />
                            <Skeleton className="w-64 h-4" />
                        </div>
                        <Skeleton className="w-44 h-12 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                        {[1, 2, 3].map(i => <BookingCardSkeleton key={i} />)}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-6 rounded-2xl text-center max-w-md">
                    <p className="font-bold text-lg mb-2">Something went wrong</p>
                    <p className="text-sm">{error}</p>
                </div>
                <button
                    onClick={() => { localStorage.removeItem('travelFlow_user'); window.location.href = '/login'; }}
                    className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all"
                >
                    Log Out &amp; Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-heading">My Booking History</h1>
                        <p className="text-slate-500 mt-1">Manage and view all your past and upcoming trips</p>
                    </div>
                    <Link
                        to="/trips"
                        className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 w-fit"
                    >
                        Explore More Trips <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {!user ? (
                    <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-200 text-center">
                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Briefcase className="w-10 h-10 text-slate-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Please login</h2>
                        <p className="text-slate-500 mb-8 max-w-md mx-auto">
                            You need to be logged in to view your booking history.
                        </p>
                        <Link to="/login" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all">
                            Sign In Now
                        </Link>
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-200 text-center">
                        <div className="bg-primary-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Briefcase className="w-10 h-10 text-primary-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">No bookings found</h2>
                        <p className="text-slate-500 mb-8 max-w-md mx-auto">
                            You haven't booked any adventures yet. Start exploring our handpicked destinations now!
                        </p>
                        <Link to="/trips" className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20">
                            Book Your First Trip
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all group">
                                <div className="flex flex-col md:flex-row">
                                    <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
                                        <img
                                            src={booking.tripImage}
                                            alt={booking.tripName}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${booking.status === 'confirmed'
                                                ? 'bg-emerald-500 text-white'
                                                : booking.status === 'pending'
                                                    ? 'bg-amber-500 text-white'
                                                    : 'bg-rose-500 text-white'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex-grow p-6 md:p-8">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                            <div>
                                                <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">Booking Ref: {booking.bookingId}</p>
                                                <h3 className="text-2xl font-bold text-slate-900 font-heading">{booking.tripName}</h3>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid</p>
                                                <p className="text-2xl font-extrabold text-slate-900 font-heading">${booking.totalPrice}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-50 mb-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-50 rounded-lg">
                                                    <Calendar className="w-5 h-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</p>
                                                    <p className="text-sm font-bold text-slate-700">{booking.travelDate}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-50 rounded-lg">
                                                    <Users className="w-5 h-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Travelers</p>
                                                    <p className="text-sm font-bold text-slate-700">{booking.persons} {booking.persons > 1 ? 'Persons' : 'Person'}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-50 rounded-lg">
                                                    <MapPin className="w-5 h-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contact</p>
                                                    <p className="text-sm font-bold text-slate-700 truncate max-w-[120px]">{booking.userName}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-50 rounded-lg">
                                                    <Calendar className="w-5 h-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Booked On</p>
                                                    <p className="text-sm font-bold text-slate-700">
                                                        {booking.createdAt?.toDate().toLocaleDateString() || 'Recently'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <p className="text-xs text-slate-400 font-medium italic">
                                                A confirmation email has been sent to {booking.userEmail}
                                            </p>
                                            <Link
                                                to={`/trip/${booking.tripId}`}
                                                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold text-sm transition-colors"
                                            >
                                                View Trip <ExternalLink className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingHistory;
