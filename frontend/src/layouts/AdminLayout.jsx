import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { Settings, LogOut, Bell, User } from 'lucide-react';
import Dropdown from '../components/ui/Dropdown';
import { useAuthStore } from '../store/authStore';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const userItems = [
    { label: 'Profile', icon: <User size={16} />, onClick: () => navigate('/admin') },
    { label: 'Settings', icon: <Settings size={16} />, onClick: () => navigate('/admin/settings') },
    { label: 'Logout', icon: <LogOut size={16} />, onClick: logout },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      {/* Admin Header */}
      <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30 shadow-sm shadow-gray-100/50">
        <div className="flex items-center gap-12">
           <NavLink to="/" className="text-2xl font-black text-primary italic tracking-tighter hover:scale-105 transition-transform">
             Stump<span className="text-secondary font-black">Mic</span>
           </NavLink>
        </div>

        <div className="flex items-center gap-6">
           <button className="relative p-2 text-gray-400 hover:text-primary transition-colors bg-gray-50 rounded-xl">
             <Bell size={20} />
             <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
           </button>
           <Dropdown 
             label={user?.username || 'Admin'} 
             items={userItems} 
           />
        </div>
      </header>

      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-8 md:p-12 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
