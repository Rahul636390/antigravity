import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    Map,
    ClipboardList,
    BarChart3,
    Plus,
    Settings,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import AdminStats from '../components/Admin/AdminStats';
import AdminTrips from '../components/Admin/AdminTrips';
import AdminBookings from '../components/Admin/AdminBookings';
import { useAuth } from '../hooks/useAuth';
import { Link, Navigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Security check: Only allow admin@travelflow.com for this demo
    // In a real app, this would be a role check from Firestore
    if (!user || user.email !== 'admin@travelflow.com') {
        return <Navigate to="/" replace />;
    }

    const navItems = [
        { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
        { id: 'trips', label: 'Manage Trips', icon: Map },
        { id: 'bookings', label: 'Bookings', icon: ClipboardList },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className={`
                ${isSidebarOpen ? 'w-64' : 'w-20'} 
                bg-slate-900 transition-all duration-300 fixed h-full z-50 flex flex-col
            `}>
                <div className="p-6 flex items-center justify-between">
                    {isSidebarOpen && (
                        <span className="text-white font-bold text-xl font-heading">TravelFlow <span className="text-primary-400">Admin</span></span>
                    )}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-grow mt-6 px-4 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`
                                w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all
                                ${activeTab === item.id
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                            `}
                        >
                            <item.icon size={20} />
                            {isSidebarOpen && <span className="font-medium">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-rose-400 transition-colors"
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-grow transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-40">
                    <h2 className="text-xl font-bold text-slate-800 font-heading capitalize">
                        {activeTab.replace('-', ' ')}
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-slate-900">{user.name}</p>
                            <p className="text-xs text-primary-600 font-medium">Administrator</p>
                        </div>
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold border-2 border-primary-50">
                            {user.name?.[0] || 'A'}
                        </div>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">
                    {activeTab === 'dashboard' && <AdminStats />}
                    {activeTab === 'trips' && <AdminTrips />}
                    {activeTab === 'bookings' && <AdminBookings />}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
