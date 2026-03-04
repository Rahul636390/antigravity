import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CreditCard, ShieldCheck, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';

const PaymentPage = () => {
    const { state } = useLocation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [enteredAmount, setEnteredAmount] = useState('');
    const [error, setError] = useState('');
    const [processing, setProcessing] = useState(false);

    if (!state) {
        return <div className="pt-24 text-center">No booking details found. Please start over.</div>;
    }

    const handlePayment = async (e) => {
        e.preventDefault();
        const amount = parseFloat(enteredAmount);

        if (amount === state.totalPrice) {
            setProcessing(true);
            try {
                // Generate booking ID
                const bookingId = 'TF-' + Math.random().toString(36).substr(2, 9).toUpperCase();

                // Convert travelDate string ("YYYY-MM-DD") to a Firestore Timestamp
                const [year, month, day] = state.travelDate.split('-').map(Number);
                const travelDateTimestamp = Timestamp.fromDate(new Date(year, month - 1, day));

                // Save to Firestore
                const bookingData = {
                    bookingId,
                    userId: user?.id || user?.uid || 'guest',
                    tripId: id,
                    tripName: state.tripName,
                    tripImage: state.tripImage,
                    userName: state.name,
                    userPhone: state.phone,
                    userEmail: state.email,
                    persons: state.persons,
                    travelDate: state.travelDate,           // readable string e.g. "2026-03-15"
                    travelDateTimestamp,                     // Firestore Timestamp for queries
                    totalPrice: state.totalPrice,
                    createdAt: serverTimestamp(),
                    status: 'pending'
                };

                await addDoc(collection(db, "bookings"), bookingData);

                // Navigate to ticket page
                navigate('/ticket', { state: { ...state, bookingId } });
            } catch (error) {
                console.error("Error saving booking:", error);
                setError("Something went wrong while confirming your booking. Please try again.");
            } finally {
                setProcessing(false);
            }
        } else {
            setError(`Please enter the exact total amount: $${state.totalPrice}`);
        }
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-xl mx-auto px-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary-600 mb-8 font-medium"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to booking
                </button>

                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                    <div className="text-center mb-8">
                        <div className="inline-block p-4 bg-primary-50 rounded-full mb-4">
                            <CreditCard className="w-10 h-10 text-primary-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900">Secure Payment</h1>
                        <p className="text-slate-500 mt-2">Finish your booking by paying the total amount</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl mb-8 flex justify-between items-center border border-slate-100">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Amount Due</p>
                            <h2 className="text-3xl font-extrabold text-slate-900">${state.totalPrice}</h2>
                        </div>
                        <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-bold animate-pulse">
                            Awaiting Payment
                        </div>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Enter total amount to confirm</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                                <input
                                    type="number"
                                    autoFocus
                                    required
                                    disabled={processing}
                                    placeholder={`Type ${state.totalPrice} here`}
                                    className={`w-full pl-8 pr-4 py-4 rounded-xl border-2 focus:outline-none transition-all text-slate-900 font-medium ${error ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-primary-500'
                                        }`}
                                    value={enteredAmount}
                                    onChange={(e) => {
                                        setEnteredAmount(e.target.value);
                                        setError('');
                                    }}
                                />
                            </div>
                            {error && (
                                <p className="text-rose-500 text-sm flex items-center gap-1 mt-2 font-medium">
                                    <AlertCircle className="w-4 h-4" /> {error}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    Confirming...
                                </>
                            ) : (
                                <>
                                    <ShieldCheck className="w-6 h-6 border-slate-400" />
                                    Pay Now
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 flex flex-col items-center gap-4 border-t border-slate-100 pt-8">
                        <div className="flex gap-4">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 gray" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 gray" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-6 opacity-50 gray" />
                        </div>
                        <p className="text-xs text-slate-400 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" /> SSL Secure Encrypted Payment System
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
