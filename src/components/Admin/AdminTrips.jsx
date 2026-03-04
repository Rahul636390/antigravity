import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot
} from 'firebase/firestore';
import {
    Plus,
    Search,
    Edit2,
    Trash2,
    ExternalLink,
    Loader2,
    Image as ImageIcon,
    MapPin,
    DollarSign,
    Clock
} from 'lucide-react';
import TripModal from './TripModal';
import AdminTripsSkeleton from './AdminTripsSkeleton';

const AdminTrips = () => {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTrip, setEditingTrip] = useState(null);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'trips'), (snapshot) => {
            const tripsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTrips(tripsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this trip?')) {
            try {
                await deleteDoc(doc(db, 'trips', id));
            } catch (error) {
                console.error("Error deleting trip:", error);
                alert("Failed to delete trip.");
            }
        }
    };

    const handleEdit = (trip) => {
        setEditingTrip(trip);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingTrip(null);
        setIsModalOpen(true);
    };

    const filteredTrips = trips.filter(trip =>
        trip.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.destination?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return <AdminTripsSkeleton />;
    }

    return (
        <div className="animate-fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search trips by name or destination..."
                        className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-700"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20"
                >
                    <Plus size={20} /> Add New Trip
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Trip Details</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Destination</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Duration</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Price</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Pricing</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredTrips.map((trip) => (
                                <tr key={trip.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                                                <img
                                                    src={trip.image || 'https://via.placeholder.com/150'}
                                                    alt={trip.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 line-clamp-1">{trip.name}</p>
                                                <div className="flex items-center gap-1 text-slate-400 text-xs mt-0.5">
                                                    <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold text-[10px]">⭐ {trip.rating || 0}</span>
                                                    <span>• {trip.reviews || 0} reviews</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <MapPin size={16} className="text-slate-400" />
                                            <span className="font-medium text-sm">{trip.destination}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Clock size={16} className="text-slate-400" />
                                            <span className="font-medium text-sm">{trip.duration}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1">
                                            <span className="text-slate-900 font-bold font-heading text-lg">${trip.price}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(trip)}
                                                className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                                                title="Edit Trip"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(trip.id)}
                                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                title="Delete Trip"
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

                {filteredTrips.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-slate-300" size={32} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900">No trips found</h4>
                        <p className="text-slate-500">Try adjusting your search criteria</p>
                    </div>
                )}
            </div>

            <TripModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                trip={editingTrip}
            />
        </div>
    );
};

export default AdminTrips;
