import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  Newspaper, 
  ShieldCheck,
  Settings,
  ChevronRight
} from 'lucide-react';

const AdminSidebar = () => {
  const menuItems = [
    { name: 'Overview', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Matches', path: '/admin/matches', icon: <Trophy size={20} /> },
    { name: 'Players', path: '/admin/players', icon: <Users size={20} /> },
    { name: 'News', path: '/admin/news', icon: <Newspaper size={20} /> },
    { name: 'Rankings', path: '/admin/rankings', icon: <Trophy size={20} /> },
    { name: 'Stats & Records', path: '/admin/records', icon: <LayoutDashboard size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="w-72 bg-white border-r border-gray-100 h-[calc(100vh-80px)] sticky top-20 hidden lg:flex flex-col p-6 animate-in slide-in-from-left duration-500">
      <div className="mb-8">
        <div className="flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-xl mb-4">
          <ShieldCheck size={20} />
          <span className="font-black text-xs uppercase tracking-widest italic">Admin Portal</span>
        </div>
      </div>

      <nav className="space-y-2 flex-grow">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => `
              flex items-center justify-between p-4 rounded-2xl transition-all group
              ${isActive 
                ? 'bg-primary text-white shadow-xl shadow-blue-900/20' 
                : 'text-gray-400 hover:bg-gray-50 hover:text-primary'}
            `}
          >
            <div className="flex items-center gap-4">
              <span className="transition-transform group-hover:scale-110">{item.icon}</span>
              <span className="font-bold">{item.name}</span>
            </div>
            <ChevronRight size={16} className={`transition-opacity ${item.path === '/admin' ? 'hidden' : 'opacity-0 group-hover:opacity-100'}`} />
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-gray-50 pt-6">
        <div className="bg-gradient-to-br from-indigo-900 to-blue-950 rounded-3xl p-6 text-white overflow-hidden relative">
           <div className="relative z-10">
              <p className="text-[10px] font-black uppercase text-blue-300">StumpMic v1.0</p>
              <p className="text-xs mt-2 opacity-60">Professional Cricket Management System</p>
           </div>
           <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
