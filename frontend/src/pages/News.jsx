import { Newspaper, Clock, ThumbsUp, MessageSquare, Share2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const NewsList = () => {
  return (
    <div className="space-y-6 md:space-y-8">
      <motion.div 
        initial={{ borderLeftWidth: 0, opacity: 0 }}
        animate={{ borderLeftWidth: 4, opacity: 1 }}
        className="border-l-4 border-secondary pl-4"
      >
        <h1 className="text-2xl md:text-3xl font-black text-primary italic flex items-center gap-3">
          <Newspaper className="text-primary" /> Latest News
        </h1>
        <p className="text-gray-500 font-bold text-sm">Breaking stories and in-depth analysis from the world of cricket.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {[1, 2, 3, 4].map((n, idx) => (
          <motion.div 
            key={n} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <NavLink 
              to={`/news/${n}`}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col group cursor-pointer hover:shadow-xl hover:shadow-blue-900/5 transition-all block h-full"
            >
            <div className="h-48 md:h-56 overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-emerald-900 flex items-center justify-center text-white/10 font-black italic text-4xl group-hover:scale-110 transition-transform duration-500">SM</div>
               <div className="absolute top-4 left-4 bg-secondary text-primary text-[10px] font-black px-3 py-1 rounded-full shadow-lg">
                  MATCH REPORT
               </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><Clock size={12} /> 2 hours ago</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-primary group-hover:text-blue-800 transition-colors leading-tight">
                  Drama at Lord's as final over wickets tilt the match to visitors.
                </h2>
                <p className="text-gray-500 text-sm mt-4 line-clamp-3 font-medium leading-relaxed">
                  The series finale turned into a classic encounter yesterday as both teams fought till the very last delivery. A masterclass in death bowling...
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-50">
                <div className="flex items-center gap-6 text-gray-400">
                   <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer"><ThumbsUp size={16} /> <span className="text-xs font-black">128</span></div>
                   <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer"><MessageSquare size={16} /> <span className="text-xs font-black">24</span></div>
                </div>
                <div className="bg-gray-50 p-2 rounded-xl hover:bg-secondary hover:text-primary transition-all">
                  <Share2 size={18} className="cursor-pointer" />
                </div>
              </div>
            </div>
            </NavLink>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NewsList;
