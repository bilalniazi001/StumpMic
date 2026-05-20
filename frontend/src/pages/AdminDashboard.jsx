import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Trophy, Users, Newspaper, Settings, ExternalLink, ChevronRight } from 'lucide-react';
import CustomCard from '../components/ui/CustomCard';
import { StatWidget } from '../components/ui/Widgets';

const AdminDashboard = () => {
  const stats = [
    { label: 'Active Matches', value: '12', trend: '8', icon: <Trophy />, color: 'bg-blue-600' },
    { label: 'Total Players', value: '450', trend: '3', icon: <Users />, color: 'bg-emerald-600' },
    { label: 'News Articles', value: '89', trend: '15', icon: <Newspaper />, color: 'bg-purple-600' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      <div>
        <h1 className="text-3xl font-black text-primary">System Overview</h1>
        <p className="text-gray-500">Real-time statistics of your cricket platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <StatWidget 
            key={stat.label} 
            label={stat.label} 
            value={stat.value} 
            trend={stat.trend} 
            icon={stat.icon} 
            color={stat.color} 
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CustomCard title="Content Management" subtitle="Quick Access" icon={<LayoutDashboard />}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-2">
            {[
              { name: 'Matches', path: '/admin/matches', icon: <Trophy size={18} /> },
              { name: 'Players', path: '/admin/players', icon: <Users size={18} /> },
              { name: 'News', path: '/admin/news', icon: <Newspaper size={18} /> },
              { name: 'Settings', path: '/admin/settings', icon: <Settings size={18} /> },
            ].map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className="flex items-center justify-between p-5 rounded-2xl border border-gray-100 hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="text-primary group-hover:scale-110 transition-transform bg-white p-2 rounded-xl border border-gray-100 shadow-sm">{item.icon}</div>
                  <span className="font-bold text-gray-700">Manage {item.name}</span>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </NavLink>
            ))}
          </div>
        </CustomCard>

        <div className="bg-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden flex flex-col justify-center shadow-2xl shadow-blue-900/40">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-4 text-secondary italic">Pro Features</h2>
              <p className="text-blue-100 mb-8 max-w-sm text-lg font-medium opacity-80">
                Bulk import player statistics and match history directly from global data providers.
              </p>
              <button className="bg-white text-primary font-black px-8 py-3 rounded-2xl flex items-center gap-2 hover:bg-secondary transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/20">
                UNLOCK NOW <ExternalLink size={18} />
              </button>
            </div>
            {/* Decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-800 rounded-full opacity-30 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-48 h-48 bg-emerald-800 rounded-full opacity-20 blur-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
