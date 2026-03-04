import React, { useState, useEffect } from 'react';
import { X, Loader2, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import { db } from '../../firebase/config';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';

const TripModal = ({ isOpen, onClose, trip }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        destination: '',
        price: '',
        duration: '',
        image: '',
        description: '',
        highlights: [],
        rating: 5,
        reviews: 0
    });
    const [highlightInput, setHighlightInput] = useState('');

    useEffect(() => {
        if (trip) {
            setFormData({
                ...trip,
                highlights: trip.highlights || []
            });
        } else {
            setFormData({
                name: '',
                destination: '',
                price: '',
                duration: '',
                image: '',
                description: '',
                highlights: [],
                rating: 5,
                reviews: 0
            });
        }
    }, [trip, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = {
                ...formData,
                price: Number(formData.price),
                rating: Number(formData.rating),
                reviews: Number(formData.reviews)
            };

            if (trip) {
                await updateDoc(doc(db, 'trips', trip.id), data);
            } else {
                await addDoc(collection(db, 'trips'), data);
            }
            onClose();
        } catch (error) {
            console.error("Error saving trip:", error);
            alert("Failed to save trip. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    const addHighlight = () => {
        if (highlightInput.trim()) {
            setFormData(prev => ({
                ...prev,
                highlights: [...prev.highlights, highlightInput.trim()]
            }));
            setHighlightInput('');
        }
    };

    const removeHighlight = (index) => {
        setFormData(prev => ({
            ...prev,
            highlights: prev.highlights.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onClick={onClose}></div>

            <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-scale-in">
                <div className="sticky top-0 bg-white border-b border-slate-100 p-6 flex items-center justify-between z-10">
                    <h3 className="text-xl font-bold text-slate-900 font-heading">
                        {trip ? 'Edit Trip' : 'Add New Trip'}
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={24} className="text-slate-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Trip Name</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                placeholder="e.g. Swiss Alps Adventure"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Destination</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                placeholder="e.g. Switzerland"
                                value={formData.destination}
                                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Price ($)</label>
                            <input
                                required
                                type="number"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                placeholder="e.g. 1200"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Duration</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                placeholder="e.g. 7 Days"
                                value={formData.duration}
                                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Image URL</label>
                        <div className="flex gap-4">
                            <div className="flex-grow">
                                <input
                                    required
                                    type="url"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-mono text-xs"
                                    placeholder="https://images.unsplash.com/..."
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>
                            {formData.image && (
                                <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                                    <img src={formData.image} className="w-full h-full object-cover" alt="Preview" />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Description</label>
                        <textarea
                            required
                            rows="4"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                            placeholder="Tell us about the trip..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-bold text-slate-700 ml-1">Highlights</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                placeholder="Add a highlight..."
                                value={highlightInput}
                                onChange={(e) => setHighlightInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addHighlight())}
                            />
                            <button
                                type="button"
                                onClick={addHighlight}
                                className="px-4 py-3 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all"
                            >
                                <Plus size={20} />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {formData.highlights.map((h, i) => (
                                <span key={i} className="flex items-center gap-2 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-xl text-sm font-bold border border-primary-100 group">
                                    {h}
                                    <button
                                        type="button"
                                        onClick={() => removeHighlight(i)}
                                        className="text-primary-300 hover:text-rose-500 transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-4 sticky bottom-0 bg-white pb-2 mt-auto">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-8 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-10 py-3 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : (trip ? 'Save Changes' : 'Create Trip')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TripModal;
