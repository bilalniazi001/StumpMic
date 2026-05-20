import React from 'react';
import { Users, Search, Filter, ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Players = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden">
        <div className="border-l-4 border-secondary pl-4">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Users className="text-primary" /> Player Directory
          </h1>
          <p className="text-gray-500">Profiles and statistics of world-class cricketers.</p>
        </div>

        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex-grow max-w-md">
          <Search className="text-gray-400 ml-2" size={20} />
          <input 
            type="text" 
            placeholder="Search players..." 
            className="flex-grow bg-transparent outline-none text-sm py-2"
          />
          <button className="bg-gray-100 p-2 rounded-xl text-gray-600 hover:bg-primary hover:text-white transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((p, idx) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <NavLink 
              to={`/player/${p}`}
              className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-transparent hover:border-secondary transition-all group flex flex-col items-center text-center cursor-pointer block h-full"
            >
              <div className="w-24 h-24 bg-gray-50 rounded-full mb-6 relative overflow-hidden flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                <Users className="text-gray-200" size={48} />
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-secondary/20 rounded-full transition-all"></div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary bg-emerald-50 px-4 py-1.5 rounded-full mb-4">India</span>
              <h3 className="font-black text-primary text-xl group-hover:text-secondary transition-colors italic tracking-tight">Rohit Sharma</h3>
              <p className="text-xs text-gray-500 mt-1 font-bold">Right-hand bat</p>
              
              <div className="grid grid-cols-2 w-full gap-4 mt-8 pt-6 border-t border-gray-50">
                <div className="text-center">
                  <p className="text-[10px] uppercase text-gray-400 font-black tracking-widest">Matches</p>
                  <p className="font-mono font-black text-primary text-lg mt-1">245</p>
                </div>
                <div className="text-center border-l border-gray-50 pl-4">
                  <p className="text-[10px] uppercase text-gray-400 font-black tracking-widest">Avg</p>
                  <p className="font-mono font-black text-secondary text-lg mt-1">48.5</p>
                </div>
              </div>
            </NavLink>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Players;
