import React, { useState } from 'react';
import { Award, ChevronRight, Trophy, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Rankings = () => {
  const [activeTab, setActiveTab] = useState('Teams');
  const [format, setFormat] = useState('T20');

  const tabs = ['Teams', 'Batting', 'Bowling', 'All-rounder'];
  const formats = ['Test', 'ODI', 'T20'];

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-secondary pl-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-2xl md:text-3xl font-black text-primary italic flex items-center gap-3">
            <Award className="text-secondary" /> ICC Rankings
          </h1>
          <p className="text-gray-500 font-bold text-sm">Latest official standings across all formats.</p>
        </motion.div>
        
        <div className="flex bg-gray-100 p-1.5 rounded-2xl shadow-inner w-full md:w-auto overflow-x-auto">
          {formats.map((f) => (
            <motion.button
              key={f}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFormat(f)}
              className={`px-5 md:px-6 py-2 rounded-xl text-xs md:text-sm font-black transition-all flex-grow md:flex-grow-0 whitespace-nowrap ${format === f ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-gray-700'}`}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-100 overflow-hidden"
      >
        <div className="flex border-b border-gray-100 bg-gray-50/50 p-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 md:px-8 py-4 text-xs md:text-sm font-black transition-all rounded-2xl whitespace-nowrap ${activeTab === tab ? 'bg-primary/5 text-primary' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block p-0 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/30 text-gray-400 text-[10px] uppercase tracking-widest font-black">
                <th className="px-8 py-5">Rank</th>
                <th className="px-8 py-5">Name</th>
                <th className="px-8 py-5">Rating</th>
                <th className="px-8 py-5 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence mode="popLayout">
                {[1, 2, 3, 4, 5, 6, 7].map((item, idx) => (
                  <motion.tr 
                    key={`${activeTab}-${idx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-8 py-5">
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm ${idx === 0 ? 'bg-secondary text-primary shadow-lg shadow-emerald-500/20' : idx === 1 ? 'bg-gray-100 text-gray-600' : 'bg-gray-50 text-gray-400'}`}>
                        {item}
                      </span>
                    </td>
                    <td className="px-8 py-5 font-black text-primary">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-tr from-gray-100 to-white rounded-full border border-gray-100 shadow-inner overflow-hidden flex items-center justify-center text-[10px] text-gray-300 font-black italic">SM</div>
                        {activeTab === 'Teams' ? 'India' : 'Virat Kohli'}
                      </div>
                    </td>
                    <td className="px-8 py-5 font-mono font-black text-blue-900">{850 - idx * 25}</td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-1 text-emerald-500 font-black">
                         <TrendingUp size={16} />
                         <span className="text-[10px]">+2</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-gray-50">
          <AnimatePresence mode="popLayout">
            {[1, 2, 3, 4, 5, 6, 7].map((item, idx) => (
              <motion.div
                key={`mobile-${activeTab}-${idx}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${idx === 0 ? 'bg-secondary text-primary' : 'bg-gray-100 text-gray-500'}`}>
                    {item}
                  </span>
                  <div>
                    <h4 className="font-black text-primary text-sm">
                      {activeTab === 'Teams' ? 'India' : 'Virat Kohli'}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-wider">{activeTab === 'Teams' ? 'Team ICC' : 'Batsman'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-black text-blue-900 text-sm">{850 - idx * 25}</div>
                  <div className="flex items-center justify-end gap-1 text-emerald-500 text-[10px] font-black">
                    <TrendingUp size={12} /> +2
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-6 md:p-8 text-center border-t border-gray-50 bg-gray-50/20">
          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest italic">Data automatically updated every 24 hours.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Rankings;
