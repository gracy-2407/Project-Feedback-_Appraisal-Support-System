import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Outlet } from 'react-router-dom';
import { LogOut, LayoutDashboard, Users, Briefcase, UserCircle, Bell, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Layout = ({ title, children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        // Simulate Notifications on Mount
        const newNotifs = [];
        newNotifs.push({ id: 1, text: `Welcome back, ${user.name}!` });

        if (user.roles.includes('ROLE_HR_ADMIN') || user.roles.includes('HR_ADMIN')) {
            newNotifs.push({ id: 2, text: '3 Projects pending review' });
            newNotifs.push({ id: 3, text: 'Appraisal Cycle Alpha is active' });
            // Show popup for HR automatically
            setTimeout(() => setShowNotifications(true), 500);
        } else if (user.roles.includes('ROLE_PROJECT_MANAGER')) {
            newNotifs.push({ id: 2, text: 'Please submit feedback for Project Alpha 1' });
        }

        setNotifications(newNotifs);
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-indigo-900 text-white shadow-xl flex flex-col">
                <div className="p-6 border-b border-indigo-800">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Briefcase size={24} className="text-indigo-300" />
                        Empower<span className="text-indigo-300">HR</span>
                    </h2>
                    <p className="text-xs text-indigo-300 mt-1">Feedback & Appraisal System</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Menu</div>

                    <button onClick={() => {
                        const roles = user.roles || [];
                        const isHR = roles.includes('ROLE_HR_ADMIN') || roles.includes('HR_ADMIN');
                        const isPM = roles.includes('ROLE_PROJECT_MANAGER') || roles.includes('PROJECT_MANAGER');

                        if (isHR) navigate('/hr');
                        else if (isPM) navigate('/pm');
                        else navigate('/employee');
                    }} className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-800 rounded-lg text-white hover:bg-indigo-700 transition">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </button>

                    {/* Add more links based on role if needed */}
                </nav>

                <div className="p-4 border-t border-indigo-800">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="bg-indigo-700 p-2 rounded-full">
                            <UserCircle size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-medium">{user.name}</p>
                            <p className="text-xs text-indigo-300 capitalize">{user.roles[0].replace('ROLE_', '').replace('_', ' ').toLowerCase()}</p>
                        </div>
                    </div>

                    <button onClick={handleLogout} className="w-full flex items-center gap-2 text-red-300 hover:text-white px-2 py-1 transition">
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto relative">
                <header className="bg-white shadow-sm border-b px-8 py-5 flex justify-between items-center z-20 relative">
                    <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>

                    <div className="relative">
                        <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition">
                            <Bell size={24} />
                            {notifications.length > 0 && <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>}
                        </button>

                        {/* Notification Popup */}
                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 animate-fade-in-down origin-top-right">
                                <div className="p-4 border-b flex justify-between items-center bg-indigo-50 rounded-t-xl">
                                    <h3 className="font-bold text-indigo-800">Notifications</h3>
                                    <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-gray-600"><X size={16} /></button>
                                </div>
                                <div className="max-h-64 overflow-y-auto">
                                    {notifications.map(n => (
                                        <div key={n.id} className="p-4 border-b last:border-0 hover:bg-gray-50 transition cursor-pointer">
                                            <p className="text-sm text-gray-700">{n.text}</p>
                                            <p className="text-xs text-gray-400 mt-1">Just now</p>
                                        </div>
                                    ))}
                                    {notifications.length === 0 && <p className="p-4 text-center text-gray-500 text-sm">No new notifications</p>}
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
