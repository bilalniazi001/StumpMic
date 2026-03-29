import React, { useEffect, useState } from 'react';
import { Radio } from 'lucide-react';
import { matchSocket } from '../services/socket';
import { motion } from 'framer-motion';

const MatchTicker = () => {
  const [matches, setMatches] = useState([
    { id: '1', title: 'IND vs AUS', score: 'IND 184/4 (18.2)' },
    { id: '2', title: 'ENG vs NZ', score: 'NZ 210/6 (42.1)' },
    { id: '3', title: 'PAK vs SA', score: 'PAK 56/1 (12.0)' },
  ]);

  useEffect(() => {
    matchSocket.connect();
    
    matchSocket.on('SCORE_UPDATE', (updatedMatches) => {
      const formatted = updatedMatches.map(m => ({
        id: m.match_id || m.id,
        title: m.title || 'Live Match',
        score: m.current_score || '0/0 (0.0)'
      }));
      setMatches(formatted);
    });

    return () => {
      matchSocket.off('SCORE_UPDATE');
      matchSocket.disconnect();
    };
  }, []);

  return (
    <div className="bg-blue-950 border-b border-white/5 text-white overflow-hidden py-1.5 md:py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <div className="flex-shrink-0 bg-red-600 text-[9px] md:text-[10px] font-black px-1.5 md:px-2 py-0.5 rounded flex items-center gap-1">
          <span className="animate-pulse h-1.5 w-1.5 bg-white rounded-full"></span> LIVE
        </div>
        
        <div className="flex-grow overflow-hidden whitespace-nowrap">
           <div className="inline-flex gap-8 md:gap-12 animate-marquee">
              {[...matches, ...matches].map((match, idx) => (
                <motion.div 
                  key={`${match.id}-${idx}`} 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 md:gap-4 cursor-pointer hover:text-secondary group transition-colors"
                >
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-wider text-blue-300 group-hover:text-secondary transition-colors">
                    {match.title}
                  </span>
                  <span className="text-[10px] md:text-xs font-mono font-bold">
                    {match.score}
                  </span>
                  <div className="w-px h-3 bg-white/10"></div>
                </motion.div>
              ))}
           </div>
        </div>

        <button className="flex-shrink-0 text-[10px] font-black text-emerald-400 hover:text-white flex items-center gap-1 group tracking-widest hidden sm:flex">
           ALL <Radio size={12} className="group-hover:animate-pulse" />
        </button>
      </div>
    </div>
  );
};

export default MatchTicker;
