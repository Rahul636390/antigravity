import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Phone, Mail, Users, Wallet, ArrowLeft, Info, Calendar } from 'lucide-react';
import BookingPageSkeleton from '../components/BookingPageSkeleton';
import { db } from '../firebase/config';
import { doc, onSnapshot, collection, query, where, getDocs } from 'firebase/firestore';

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        persons: 1,
        travelDate: '',
    });

    const [availableSeats, setAvailableSeats] = useState(null);
    const [checkingAvailability, setCheckingAvailability] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);

        // Real-time listener for trip details during booking
        const tripRef = doc(db, "trips", id);
        const unsubscribe = onSnapshot(tripRef, (docSnap) => {
            if (docSnap.exists()) {
                setTrip({ id: docSnap.id, ...docSnap.data() });
            }
            setLoading(false);
        }, (error) => {
            console.error("Error listening to trip in booking:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [id]);

    // Check availability whenever trip, date or persons change
    useEffect(() => {
        const checkAvailability = async () => {
            if (!trip || !formData.travelDate) {
                setAvailableSeats(null);
                return;
            }

            setCheckingAvailability(true);
            try {
                const q = query(
                    collection(db, "bookings"),
                    where("tripId", "==", id),
                    where("travelDate", "==", formData.travelDate)
                );

                const querySnapshot = await getDocs(q);
                let bookedSeats = 0;
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    if (data.status === 'confirmed' || data.status === 'pending') {
                        bookedSeats += data.persons;
                    }
                });

                const maxCapacity = trip.maxCapacity || 20; // Default to 20 if not specified
                const available = maxCapacity - bookedSeats;
                setAvailableSeats(available < 0 ? 0 : available);
            } catch (error) {
                console.error("Error checking availability:", error);
            } finally {
                setCheckingAvailability(false);
            }
        };

        const timeoutId = setTimeout(checkAvailability, 500);
        return () => clearTimeout(timeoutId);
    }, [id, trip, formData.travelDate]);

    if (loading) {
        return <BookingPageSkeleton />;
    }

    if (!trip) return <div className="pt-24 text-center font-bold">Trip not found</div>;

    const totalPrice = trip.price * formData.persons;
    const isAvailable = availableSeats === null || availableSeats >= formData.persons;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'persons' ? Math.max(1, parseInt(value) || 1) : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!isAvailable) {
            alert(`Only ${availableSeats} seats available for this date.`);
            return;
        }

        navigate(`/payment/${trip.id}`, {
            state: {
                ...formData,
                totalPrice,
                tripName: trip.name,
                tripImage: trip.image
            }
        });
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50 text-sans">
            <div className="max-w-6xl mx-auto px-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-8 font-medium"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to details
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Trip Summary (Left) */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Trip Summary</h2>
                        <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                            <img src={trip.image} alt={trip.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-6">
                                <p className="text-white/80 text-sm font-bold uppercase tracking-wider">{trip.destination}</p>
                                <h3 className="text-2xl font-bold text-white font-heading">{trip.name}</h3>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between py-3 border-b border-slate-50">
                                <span className="text-slate-500 font-medium">Price per person</span>
                                <span className="font-bold text-slate-900">${trip.price}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-50">
                                <span className="text-slate-500 font-medium">Number of persons</span>
                                <span className="font-bold text-slate-900">x {formData.persons}</span>
                            </div>
                            <div className="flex justify-between py-4">
                                <span className="text-lg font-bold text-slate-900 font-heading">Total Price</span>
                                <span className="text-3xl font-extrabold text-primary-600 font-heading">${totalPrice}</span>
                            </div>
                        </div>

                        {formData.travelDate && (
                            <div className={`mt-6 p-4 rounded-2xl border flex items-center gap-3 ${isAvailable ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'}`}>
                                {checkingAvailability ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Info className="w-5 h-5 shrink-0" />
                                )}
                                <p className="text-sm font-medium">
                                    {checkingAvailability
                                        ? 'Checking availability...'
                                        : isAvailable
                                            ? `${availableSeats} seats available for ${formData.travelDate}`
                                            : `Sorry, only ${availableSeats} seats left for this date.`
                                    }
                                </p>
                            </div>
                        )}

                        <div className="mt-8 p-4 bg-primary-50 rounded-2xl border border-primary-100 flex gap-4">
                            <Info className="w-6 h-6 text-primary-600 shrink-0" />
                            <p className="text-sm text-primary-900">
                                Your booking is held for 30 minutes. Complete the payment to secure your seats.
                            </p>
                        </div>
                    </div>

                    {/* Booking Form (Right) */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2 font-heading">
                            <Users className="w-6 h-6 text-primary-600" /> Traveler Information
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="Enter name"
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            placeholder="Phone number"
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email"
                                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Number of Persons</label>
                                    <div className="relative">
                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="number"
                                            min="1"
                                            name="persons"
                                            value={formData.persons}
                                            onChange={handleInputChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Select Travel Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="date"
                                            name="travelDate"
                                            min={new Date().toISOString().split('T')[0]}
                                            value={formData.travelDate}
                                            onChange={handleInputChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={!isAvailable || checkingAvailability}
                                className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/30 flex items-center justify-center gap-3 active:scale-[0.98] font-heading disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Wallet className="w-6 h-6" /> {isAvailable ? 'Confirm Booking' : 'Fully Booked'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
