import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import {
    Search,
    Calendar,
    User,
    Tag,
    Trash2,
    XCircle,
    CheckCircle2,
    Loader2,
    Info,
    MoreVertical
} from 'lucide-react';
import AdminBookingsSkeleton from './AdminBookingsSkeleton';

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const bookingsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setBookings(bookingsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleApproveBooking = async (id) => {
        try {
            await updateDoc(doc(db, 'bookings', id), {
                status: 'confirmed'
            });
        } catch (error) {
            console.error("Error approving booking:", error);
            alert("Failed to approve booking.");
        }
    };

    const handleRejectBooking = async (id) => {
        if (window.confirm('Are you sure you want to REJECT this booking?')) {
            try {
                await updateDoc(doc(db, 'bookings', id), {
                    status: 'rejected'
                });
            } catch (error) {
                console.error("Error rejecting booking:", error);
                alert("Failed to reject booking.");
            }
        }
    };

    const handleCancelBooking = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking?')) {
            try {
                await updateDoc(doc(db, 'bookings', id), {
                    status: 'cancelled'
                });
            } catch (error) {
                console.error("Error cancelling booking:", error);
                alert("Failed to cancel booking.");
            }
        }
    };

    const handleDeleteBooking = async (id) => {
        if (window.confirm('Are you sure you want to PERMANENTLY delete this booking record?')) {
            try {
                await deleteDoc(doc(db, 'bookings', id));
            } catch (error) {
                console.error("Error deleting booking:", error);
                alert("Failed to delete booking.");
            }
        }
    };

    const filteredBookings = bookings.filter(booking =>
        booking.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.tripName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.bookingId?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return <AdminBookingsSkeleton />;
    }

    return (
        <div className="animate-fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search bookings by name, trip, or ID..."
                        className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-700"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Booking Info</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Customer</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date & Persons</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="font-bold text-slate-900">{booking.tripName}</p>
                                            <p className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mt-0.5">ID: {booking.bookingId}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-xs">
                                                {booking.userName?.[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-700 text-sm">{booking.userName}</p>
                                                <p className="text-xs text-slate-400">{booking.userEmail}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Calendar size={14} className="text-slate-400" />
                                                <span className="font-medium text-xs">{booking.travelDate}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <User size={14} className="text-slate-400" />
                                                <span className="font-medium text-xs">{booking.persons} {booking.persons > 1 ? 'Persons' : 'Person'}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-slate-900 font-bold font-heading">${booking.totalPrice}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${booking.status === 'confirmed'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : booking.status === 'cancelled' || booking.status === 'rejected'
                                                ? 'bg-rose-100 text-rose-700'
                                                : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {booking.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleApproveBooking(booking.id)}
                                                        className="p-2 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                                                        title="Accept Booking"
                                                    >
                                                        <CheckCircle2 size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectBooking(booking.id)}
                                                        className="p-2 text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                        title="Reject Booking"
                                                    >
                                                        <XCircle size={18} />
                                                    </button>
                                                </>
                                            )}
                                            {booking.status === 'confirmed' && (
                                                <button
                                                    onClick={() => handleCancelBooking(booking.id)}
                                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                    title="Cancel Booking"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDeleteBooking(booking.id)}
                                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                title="Delete Permanently"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredBookings.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Tag className="text-slate-300" size={32} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900">No bookings found</h4>
                        <p className="text-slate-500">Try adjusting your search criteria</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminBookings;
