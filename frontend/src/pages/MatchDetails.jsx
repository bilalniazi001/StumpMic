import React from 'react';
import { PlayCircle, Award, TrendingUp, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const MatchDetails = () => {
    return (
        <div className="space-y-6 md:space-y-8">
            {/* Match Header Card */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100 shadow-xl shadow-blue-900/5"
            >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <span className="bg-primary/5 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter italic w-fit">Live - 1st Test</span>
                    <div className="md:text-right">
                        <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">Antigravity Stadium, London</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="flex flex-col items-center lg:items-end gap-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-900 rounded-[1.5rem] md:rounded-3xl flex items-center justify-center text-white font-black text-xl md:text-2xl shadow-xl shadow-blue-900/20">IND</div>
                        <h2 className="text-xl md:text-2xl font-black text-primary">India</h2>
                        <div className="text-center lg:text-right">
                            <p className="text-3xl md:text-4xl font-mono font-black text-gray-800">342/8</p>
                            <p className="text-xs md:text-sm font-bold text-gray-400 mt-1">(88.4 Overs)</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <div className="h-20 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent hidden lg:block"></div>
                        <div className="bg-secondary/10 text-secondary px-6 py-2 rounded-xl md:rounded-full font-black text-xs md:text-sm italic tracking-widest border border-secondary/10">VS</div>
                        <div className="h-20 w-px bg-gradient-to-t from-transparent via-gray-200 to-transparent hidden lg:block"></div>
                    </div>

                    <div className="flex flex-col items-center lg:items-start gap-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-900 rounded-[1.5rem] md:rounded-3xl flex items-center justify-center text-white font-black text-xl md:text-2xl shadow-xl shadow-emerald-900/20">ENG</div>
                        <h2 className="text-xl md:text-2xl font-black text-primary">England</h2>
                        <div className="text-center lg:text-left">
                            <p className="text-2xl md:text-4xl font-mono font-black text-gray-300 italic">Yet to bat</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 md:mt-12 bg-gray-50/50 rounded-[1.5rem] md:rounded-3xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 border border-white">
                    <div className="flex items-center gap-3">
                        <PlayCircle className="text-secondary" size={20} />
                        <span className="text-xs md:text-sm font-black text-gray-600">Day 1: Stumps</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-300 rounded-full hidden md:block"></div>
                    <div className="flex items-center gap-3">
                        <Award className="text-secondary" size={20} />
                        <span className="text-xs md:text-sm font-black text-gray-600 text-center">Rishabh Pant: 104* (132)</span>
                    </div>
                </div>
            </motion.div>

            {/* Scorecard Tabbed Content */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-blue-900/5 border border-gray-100"
            >
                <div className="flex bg-gray-50/50 p-2 gap-2 overflow-x-auto scrollbar-hide">
                    {['Scorecard', 'Commentary', 'Squads', 'Analysis'].map((tab, idx) => (
                        <button key={tab} className={`px-5 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${idx === 0 ? 'bg-primary text-white shadow-lg shadow-blue-900/20' : 'text-gray-400 hover:bg-white hover:text-primary'}`}>
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="p-8 md:p-12 text-center">
                    <div className="max-w-md mx-auto space-y-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center mx-auto shadow-inner">
                            <Info size={32} />
                        </div>
                        <h3 className="text-xl font-black text-primary italic">Live Data Ecosystem</h3>
                        <p className="text-gray-500 text-sm font-medium leading-relaxed">
                            Full scorecard, ball-by-ball commentary, and analytical insights are dynamically fetched from synchronized scrapers and broadcast via Socket.IO.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default MatchDetails;
