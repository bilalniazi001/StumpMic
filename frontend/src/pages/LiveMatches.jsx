import React from 'react';
import { useLiveMatches } from '../hooks/useMatches';
import MatchCard from '../components/MatchCard';
import { Loader2, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

const LiveMatches = () => {
  const { data: matches, isLoading, isError } = useLiveMatches();

  return (
    <div className="space-y-6 md:space-y-8">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3 border-l-4 border-secondary pl-4"
      >
        <div className="bg-primary/5 p-2 rounded-xl">
          <Radio className="text-primary" size={24} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-primary italic">Live & Upcoming</h1>
          <p className="text-[10px] md:text-xs text-secondary font-black tracking-widest uppercase">Real-time Global Coverage</p>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 md:py-32 gap-6 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="relative">
            <Loader2 className="animate-spin text-primary" size={48} />
            <div className="absolute inset-0 animate-ping bg-primary/20 rounded-full -z-10"></div>
          </div>
          <p className="text-gray-500 font-black italic tracking-wide">Syncing with satellite data...</p>
        </div>
      ) : isError ? (
        <div className="bg-red-50 text-red-600 p-8 md:p-12 rounded-[2.5rem] text-center border border-red-100 shadow-lg shadow-red-900/5">
          <p className="font-black text-xl italic mb-2">Satellite Sync Failed</p>
          <p className="text-sm font-bold opacity-80 max-w-sm mx-auto">We encountered a signal error. Our engineers are investigating. Please refresh the broadcast.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {matches?.map((match, idx) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <MatchCard match={match} />
            </motion.div>
          ))}
          {(!matches || matches?.length === 0) && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="col-span-full bg-white p-12 md:p-24 rounded-[3rem] border border-gray-100 text-center shadow-xl shadow-blue-900/5"
            >
              <div className="bg-gray-50/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-white">
                <Radio className="text-gray-300" size={32} />
              </div>
              <h3 className="text-2xl font-black text-primary italic">No Active Broadcasts</h3>
              <p className="text-gray-500 mt-2 font-medium max-w-sm mx-auto uppercase tracking-tighter text-xs">Stay tuned. The next big match sequence is about to begin.</p>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default LiveMatches;
