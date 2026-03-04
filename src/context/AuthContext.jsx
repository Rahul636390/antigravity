import React, { useState } from 'react';
import { AuthContext } from './context';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('travelFlow_user');
        try {
            return storedUser ? JSON.parse(storedUser) : null;
        } catch {
            return null;
        }
    });

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('travelFlow_user', JSON.stringify(userData));
    };

    const signup = (userData) => {
        setUser(userData);
        localStorage.setItem('travelFlow_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('travelFlow_user');
        window.location.href = '/login';
    };

    // Since localStorage is synchronous, we don't strictly need a loading state
    // for the initial mount in this dummy implementation.
    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading: false }}>
            {children}
        </AuthContext.Provider>
    );
};
