import { Link } from 'react-router-dom';
import { Compass, MapPin, Briefcase, User, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2">
                        <Compass className="w-8 h-8 text-primary-600" />
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            TravelFlow
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Home</Link>
                        <Link to="/trips" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Destinations</Link>
                        <Link to="/about" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">About</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                {user.email === 'admin@travelflow.com' && (
                                    <Link
                                        to="/admin"
                                        className="hidden lg:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-bold text-sm px-3 py-2 transition-all hover:bg-primary-50 rounded-lg"
                                    >
                                        <Compass className="w-4 h-4" /> Admin Panel
                                    </Link>
                                )}
                                <Link
                                    to="/history"
                                    className="hidden lg:flex items-center gap-2 text-slate-600 hover:text-primary-600 font-bold text-sm px-3 py-2 transition-all hover:bg-slate-50 rounded-lg"
                                >
                                    <Briefcase className="w-4 h-4 text-primary-500" /> My Bookings
                                </Link>
                                <div className="hidden md:flex flex-col items-end">
                                    <span className="text-sm font-bold text-slate-900 leading-none">{user.name}</span>
                                    <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tight">Traveler</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="p-2 text-slate-500 hover:text-rose-600 transition-colors bg-slate-50 rounded-full hover:bg-rose-50"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/login"
                                    className="text-slate-600 hover:text-primary-600 font-bold text-sm px-4 py-2 transition-all"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/trips"
                                    className="bg-primary-600 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-primary-700 transition-all hover:shadow-lg active:scale-95"
                                >
                                    Book Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
