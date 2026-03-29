import React from 'react';
import { useLiveMatches } from '../hooks/useMatches';
import MatchCard from '../components/MatchCard';
import ShimmerButton from '../components/ui/ShimmerButton';
import CustomCard from '../components/ui/CustomCard';
import { StatWidget, PollWidget } from '../components/ui/Widgets';
import { Trophy, TrendingUp, Radio, Newspaper } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const { data: matches, isLoading } = useLiveMatches();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-[400px] md:h-[500px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-primary text-white shadow-2xl shadow-blue-900/30 border border-blue-800"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/80 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 flex items-center justify-center font-black text-[12rem] md:text-[20rem] italic pointer-events-none select-none">SM</div>
        
        <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-20 max-w-2xl">
           <motion.div 
             initial={{ x: -20, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="bg-secondary/20 text-secondary w-fit px-4 py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest mb-6 border border-secondary/20 flex items-center gap-2"
           >
              <span className="animate-pulse w-2 h-2 bg-secondary rounded-full"></span>
              The Series Finale
           </motion.div>
           <motion.h1 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.4 }}
             className="text-4xl md:text-7xl font-black italic tracking-tighter leading-none mb-6"
           >
              CRICKET AT ITS <br/><span className="text-secondary underline decoration-4 underline-offset-8">FINEST</span>.
           </motion.h1>
           <motion.p 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="text-blue-200 text-base md:text-lg font-bold mb-8 leading-relaxed max-w-md"
           >
              Experience real-time scores, in-depth analysis, and official ICC rankings all in one place.
           </motion.p>
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="flex flex-wrap gap-4"
           >
              <ShimmerButton className="bg-secondary text-primary hover:bg-emerald-400">
                EXPLORE NOW
              </ShimmerButton>
              <button className="px-8 py-3 rounded-xl border border-white/20 font-bold hover:bg-white/10 transition-all text-sm">
                LATEST NEWS
              </button>
           </motion.div>
        </div>
      </motion.section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Stats Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
           <StatWidget label="Total Matches" value="1,248" trend="12" icon={<Trophy />} color="bg-secondary text-primary" />
           <StatWidget label="Live Viewers" value="84.2K" trend="5.4" icon={<Radio />} color="bg-red-500" />
           <PollWidget 
            question="Who will win the ICC Champions Trophy 2025?" 
            options={[
              { label: 'India', percent: 45 },
              { label: 'Pakistan', percent: 38 },
              { label: 'Australia', percent: 17 }
            ]} 
           />
        </motion.div>

        {/* Center Live Feed */}
        <div className="lg:col-span-2 space-y-8">
           <div className="flex items-center justify-between border-l-4 border-secondary pl-4">
              <h2 className="text-2xl md:text-3xl font-black text-primary italic">Featured Live</h2>
              <NavLink to="/live" className="text-[10px] font-black text-secondary hover:underline tracking-widest">VIEW ALL</NavLink>
           </div>

           <div className="grid gap-6">
              {isLoading ? (
                [1, 2].map(i => <div key={i} className="h-48 bg-gray-100 rounded-[2rem] animate-pulse"></div>)
              ) : (
                matches?.slice(0, 2).map((match, idx) => (
                  <motion.div
                    key={match.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <MatchCard match={match} />
                  </motion.div>
                ))
              )}
           </div>

           <CustomCard title="Platform Statistics" subtitle="Live Data Pipeline" icon={<TrendingUp />}>
              <div className="space-y-4">
                 <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <span className="font-bold text-gray-500 text-sm">API Response Time</span>
                    <span className="font-mono font-black text-emerald-600">42ms</span>
                 </div>
                 <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <span className="font-bold text-gray-500 text-sm">Update Frequency</span>
                    <span className="font-mono font-black text-blue-600">Every 10s</span>
                 </div>
              </div>
           </CustomCard>
        </div>

        {/* Right Trending Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
           <div className="flex items-center justify-between border-l-4 border-primary pl-4">
              <h2 className="text-2xl font-black text-primary italic">Editorial</h2>
           </div>
           {[1, 2, 3].map(i => (
             <div key={i} className="group border-b border-gray-100 pb-6 cursor-pointer">
                <p className="text-[10px] font-black uppercase text-secondary mb-2 tracking-widest">Analysis • 2H AGO</p>
                <h3 className="font-black text-gray-800 group-hover:text-primary transition-colors leading-snug">
                  The impact of DRS on modern day leg-spin bowling.
                </h3>
             </div>
           ))}
           <div className="glass p-6 rounded-[2rem] border border-primary/10">
              <Newspaper className="text-primary mb-4" />
              <p className="font-bold text-gray-700 text-sm">Get the latest cricket gossip delivered daily.</p>
              <input type="text" placeholder="Your email..." className="w-full bg-white border border-gray-200 mt-4 px-4 py-2 rounded-xl text-sm outline-none focus:border-primary" />
              <button className="w-full bg-primary text-white font-bold py-2 mt-4 rounded-xl text-xs hover:bg-blue-900 transition-all">SUBSCRIBE</button>
           </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
