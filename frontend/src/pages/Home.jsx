import React from 'react';
import { useLiveMatches } from '../hooks/useMatches';
import MatchTicker from '../components/MatchTicker';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Newspaper, ChevronRight } from 'lucide-react';

const Home = () => {
  const { data: matches, isLoading } = useLiveMatches();

  return (
    <div className="bg-background min-h-screen">
      <MatchTicker />

      {/* Professional Hero Section (CA Style) */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Feature News */}
          <div className="lg:col-span-2 relative group cursor-pointer overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop" 
              alt="Feature News" 
              className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
              <span className="bg-accent text-white w-fit px-3 py-1 text-xs font-black uppercase mb-4 tracking-tighter">NEWS</span>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 tracking-tighter">
                THE CHAMPIONS RETURN: <br/> GLOBAL DOMINANCE CONTINUES
              </h1>
              <p className="text-gray-200 text-lg max-w-2xl line-clamp-2">
                A deep dive into the strategies that led to the most successful season in the history of the sport.
              </p>
            </div>
          </div>

          {/* Side Headlines */}
          <div className="bg-white border border-gray-100 flex flex-col">
            <div className="bg-primary text-white p-4 flex items-center gap-2">
              <Newspaper size={20} />
              <h2 className="font-black uppercase tracking-tighter">Latest Headlines</h2>
            </div>
            <div className="flex-1 divide-y divide-gray-100">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                  <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Global Update</span>
                  <h3 className="font-bold text-gray-800 leading-tight mt-1 group-hover:text-primary transition-colors">
                    Breaking: New player rankings announced for the upcoming season...
                  </h3>
                </div>
              ))}
            </div>
            <NavLink to="/news" className="p-4 bg-gray-50 text-center font-bold text-sm text-primary hover:text-secondary flex items-center justify-center gap-2">
              View All News <ChevronRight size={16} />
            </NavLink>
          </div>
        </div>
      </section>

      {/* Featured Matches Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="section-title">Featured Matches</h2>
            <NavLink to="/matches" className="text-secondary font-black text-sm tracking-tighter hover:underline">VIEW SCHEDULE</NavLink>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              [1, 2, 3].map(i => <div key={i} className="h-48 bg-white border border-gray-200 animate-pulse"></div>)
            ) : (
              matches?.slice(0, 3).map((match, idx) => (
                <motion.div
                  key={match.id}
                  whileHover={{ y: -5 }}
                  className="bg-white border border-gray-200 p-6 flex flex-col gap-4 shadow-sm"
                >
                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    <span>{match.venue}</span>
                    <span className="text-red-600">{match.status}</span>
                  </div>
                  <div className="flex items-center justify-between font-black text-lg">
                    <span>{match.team1?.short_name || 'T1'}</span>
                    <span className="text-gray-300">vs</span>
                    <span>{match.team2?.short_name || 'T2'}</span>
                  </div>
                  <NavLink to={`/match/${match.id}`} className="mt-4 text-center border border-primary text-primary py-2 text-xs font-bold uppercase hover:bg-primary hover:text-white transition-all">
                    Match Centre
                  </NavLink>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
