import React from 'react';
import { motion } from 'framer-motion';

const MatchTicker = () => {
  // Mock data for now
  const matches = [
    { teams: 'AUS vs IND', score: 'AUS 324/5', status: 'LIVE' },
    { teams: 'ENG vs NZ', score: 'NZ 124/2', status: 'LIVE' },
    { teams: 'RSA vs WI', score: 'RSA 245 & 12/0', status: 'STUMPS' },
    { teams: 'PAK vs SL', score: 'PAK 189/10', status: 'RESULT' },
  ];

  return (
    <div className="bg-[#001D36] text-white overflow-hidden py-2 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          className="flex space-x-12"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          {[...matches, ...matches].map((match, i) => (
            <div key={i} className="flex items-center gap-4 whitespace-nowrap border-r border-white/10 pr-12 last:border-0">
              <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                match.status === 'LIVE' ? 'bg-red-600' : 'bg-gray-600'
              }`}>
                {match.status}
              </span>
              <span className="font-bold text-sm tracking-wide">{match.teams}</span>
              <span className="font-black text-secondary text-sm">{match.score}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MatchTicker;
