import React from 'react';
import { User, Award, Globe, Shield, Star, BarChart3, Clock } from 'lucide-react';

const PlayerProfile = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-top duration-700">
      {/* Hero Banner */}
      <div className="bg-primary rounded-[2.5rem] overflow-hidden relative min-h-[400px] flex items-end shadow-2xl shadow-blue-900/40">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 flex items-center justify-center font-black text-[20rem] italic pointer-events-none">SM</div>
        
        <div className="relative z-20 p-12 w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-8">
           <div className="flex items-center gap-8">
              <div className="w-32 h-32 md:w-48 md:h-48 bg-white/10 backdrop-blur-md rounded-[2rem] border border-white/20 flex items-center justify-center text-white/20">
                 <User size={100} />
              </div>
              <div className="text-center md:text-left">
                 <div className="flex items-center gap-2 bg-secondary/20 text-secondary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest w-fit mb-4 mx-auto md:mx-0">
                    <Star size={14} /> Legend
                 </div>
                 <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter">VIRAT KOHLI</h1>
                 <p className="text-blue-200 text-lg md:text-2xl font-bold mt-2 flex items-center justify-center md:justify-start gap-3">
                    <Globe size={24} className="text-secondary" /> INDIA • Top-order Batter
                 </p>
              </div>
           </div>
           
           <div className="flex gap-4">
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 text-center min-w-[120px]">
                 <p className="text-sm font-bold text-blue-300 uppercase">ODI Runs</p>
                 <p className="text-3xl font-black text-white mt-1">13,848</p>
              </div>
              <div className="bg-secondary p-6 rounded-3xl text-primary text-center min-w-[120px] shadow-xl shadow-emerald-500/20">
                 <p className="text-sm font-black uppercase opacity-60">Avg</p>
                 <p className="text-3xl font-black mt-1">58.6</p>
              </div>
           </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-black text-primary mb-8 flex items-center gap-3">
               <BarChart3 className="text-secondary" /> Career Statistics
            </h2>
            <div className="grid grid-cols-3 gap-4">
               {['Test', 'ODI', 'T20I'].map((format) => (
                  <div key={format} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center hover:bg-white hover:shadow-lg transition-all cursor-pointer">
                     <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">{format}</p>
                     <div className="space-y-3">
                        <div className="flex justify-between text-sm"><span className="text-gray-500">Matches</span><span className="font-bold">113</span></div>
                        <div className="flex justify-between text-sm"><span className="text-gray-500">Innings</span><span className="font-bold">191</span></div>
                        <div className="flex justify-between text-sm"><span className="text-gray-500">100s</span><span className="font-bold">29</span></div>
                        <div className="flex justify-between text-sm"><span className="text-gray-500">50s</span><span className="font-bold">30</span></div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         <div className="bg-primary rounded-[2rem] p-8 text-white flex flex-col justify-between">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
               <Shield className="text-secondary" size={24} /> Bio & Info
            </h2>
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <Clock className="text-blue-300" />
                  <div>
                     <p className="text-[10px] uppercase font-black text-blue-400">Date of Birth</p>
                     <p className="font-bold">Nov 05, 1988 (Age 35)</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <Globe className="text-blue-300" />
                  <div>
                     <p className="text-[10px] uppercase font-black text-blue-400">Birth Place</p>
                     <p className="font-bold">Delhi, India</p>
                  </div>
               </div>
            </div>
            <div className="mt-12 bg-white/5 rounded-2xl p-4 border border-white/5 italic text-sm text-blue-100">
               "Self-belief and hard work will always earn you success."
            </div>
         </div>
      </div>
    </div>
  );
};

export default PlayerProfile;
