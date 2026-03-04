import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Loader2, ArrowRight, ShieldCheck, Phone, MessageSquare } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { sendOTP, verifyOTP } from '../firebase/otpService';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'phone'
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        phoneNumber: '',
        otp: ''
    });
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [error, setError] = useState('');
    const message = location.state?.message;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSendOTP = async () => {
        if (!formData.phoneNumber || formData.phoneNumber.length < 10) {
            setError('Please enter a valid phone number');
            return;
        }

        setOtpLoading(true);
        setError('');

        try {
            const result = await sendOTP(formData.phoneNumber);
            if (result.success) {
                setOtpSent(true);
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Failed to send OTP. Please try again.');
        } finally {
            setOtpLoading(false);
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await verifyOTP(formData.phoneNumber, formData.otp);
            if (result.success) {
                login(result.user);
                const from = location.state?.from?.pathname || "/";
                navigate(from, { replace: true });
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Check localStorage first
            const dummyUsers = JSON.parse(localStorage.getItem('dummy_users') || '[]');
            const localUser = dummyUsers.find(u => u.email === formData.email && u.password === formData.password);

            let authenticatedUser = null;

            if (localUser && localUser.id) {
                // User found in localStorage with a valid id
                authenticatedUser = localUser;
            } else {
                // Either not found locally or missing id — check Firestore
                const q = query(
                    collection(db, "users"),
                    where("email", "==", formData.email),
                    where("password", "==", formData.password)
                );

                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    const userDoc = querySnapshot.docs[0];
                    authenticatedUser = { id: userDoc.id, ...userDoc.data() };

                    // Sync to localStorage with the proper id
                    const updatedUsers = dummyUsers.filter(u => u.email !== formData.email);
                    updatedUsers.push(authenticatedUser);
                    localStorage.setItem('dummy_users', JSON.stringify(updatedUsers));
                }
            }

            if (!authenticatedUser) {
                setError('Invalid email or password');
                setLoading(false);
                return;
            }

            // Strip password before storing in session
            const userData = { ...authenticatedUser };
            delete userData.password;

            login(userData);

            const from = location.state?.from?.pathname || "/";
            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 py-20 px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="inline-flex p-3 bg-primary-100 rounded-full mb-4 text-primary-600">
                        <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-2 font-heading">Welcome Back</h1>
                    <p className="text-slate-500 font-medium font-heading">Sign in to continue your adventure</p>
                </div>

                <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
                    {message && (
                        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl text-sm font-medium mb-6 border border-emerald-100 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                            {message}
                        </div>
                    )}

                    {/* Tabs for Login Method */}
                    <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
                        <button
                            onClick={() => {
                                setLoginMethod('email');
                                setError('');
                            }}
                            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${loginMethod === 'email' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Email
                        </button>
                        <button
                            onClick={() => {
                                setLoginMethod('phone');
                                setError('');
                            }}
                            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${loginMethod === 'phone' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            Phone / OTP
                        </button>
                    </div>

                    {loginMethod === 'email' ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="name@example.com"
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-sm font-bold text-slate-700">Password</label>
                                    <button type="button" className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors">Forgot?</button>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        required
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="bg-rose-50 text-rose-600 p-4 rounded-xl text-sm font-medium flex items-center gap-2 border border-rose-100">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98] font-heading mt-4 flex items-center justify-center gap-3"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Sign In'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleOtpSubmit} className="space-y-6">
                            {!otpSent ? (
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="tel"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            placeholder="+1 234 567 890"
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 ml-1">OTP will be shown in the browser console for testing.</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center ml-1">
                                        <label className="text-sm font-bold text-slate-700">6-Digit OTP</label>
                                        <button
                                            type="button"
                                            onClick={() => setOtpSent(false)}
                                            className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors"
                                        >
                                            Change Number
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            required
                                            type="text"
                                            name="otp"
                                            maxLength={6}
                                            value={formData.otp}
                                            onChange={handleChange}
                                            placeholder="000000"
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-900 tracking-[0.5em] text-center"
                                        />
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="bg-rose-50 text-rose-600 p-4 rounded-xl text-sm font-medium flex items-center gap-2 border border-rose-100">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                                    {error}
                                </div>
                            )}

                            {!otpSent ? (
                                <button
                                    type="button"
                                    onClick={handleSendOTP}
                                    disabled={otpLoading}
                                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98] font-heading mt-4 flex items-center justify-center gap-3"
                                >
                                    {otpLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Send OTP'}
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-xl active:scale-[0.98] font-heading mt-4 flex items-center justify-center gap-3"
                                >
                                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Verify & Sign In'}
                                </button>
                            )}
                        </form>
                    )}

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 font-medium">
                            New to TravelFlow?{' '}
                            <Link to="/signup" className="text-primary-600 font-bold hover:underline">
                                Create an Account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Login;
