import React from 'react';
import { Plus, Search, User, Edit2, Trash2 } from 'lucide-react';

const ManagePlayers = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary">Player Database</h1>
          <p className="text-gray-500 text-sm">Manage cricketer profiles and statistics.</p>
        </div>
        <button className="bg-primary text-white font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-900 transition-all shadow-lg shadow-blue-100">
          <Plus size={20} /> Add Player
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4">
           <div className="md:col-span-3 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" placeholder="Find player by name or team..." className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:bg-white focus:border-primary transition-all" />
           </div>
           <select className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm outline-none">
              <option>All Teams</option>
              <option>India</option>
              <option>Pakistan</option>
           </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 border-t border-gray-50">
           {[1, 2, 3, 4, 5, 6].map((p) => (
             <div key={p} className="p-4 bg-gray-50/50 rounded-2xl border border-gray-50 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-300"><User size={20} /></div>
                   <div>
                      <h3 className="font-bold text-sm text-gray-800">Virat Kohli</h3>
                      <p className="text-[10px] text-gray-400 uppercase font-black">India • Batsman</p>
                   </div>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 text-gray-400 hover:text-primary"><Edit2 size={14} /></button>
                   <button className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default ManagePlayers;
