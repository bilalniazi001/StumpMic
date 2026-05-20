import React from 'react';
import { Newspaper, Calendar, User, Share2, Facebook, Twitter, Link2, MessageCircle } from 'lucide-react';

const NewsDetail = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-secondary font-black text-xs uppercase tracking-widest">
           <span className="bg-emerald-50 px-3 py-1 rounded-full">Analysis</span>
           <span>• 12 Mar, 2026</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-primary leading-tight">
          The Tactical Shift in Post-Powerplay Strategy: A Deep Dive
        </h1>
        <div className="flex items-center justify-between border-y border-gray-100 py-6">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">AN</div>
              <div>
                 <p className="font-bold text-gray-800">Antigravity News</p>
                 <p className="text-xs text-gray-500">Cricket Lead Analyst</p>
              </div>
           </div>
           <div className="flex items-center gap-3">
              <button className="p-2 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-full transition-colors"><Facebook size={18} /></button>
              <button className="p-2 bg-gray-50 text-gray-400 hover:text-sky-500 rounded-full transition-colors"><Twitter size={18} /></button>
              <button className="p-2 bg-gray-50 text-gray-400 hover:text-primary rounded-full transition-colors"><Link2 size={18} /></button>
           </div>
        </div>
      </div>

      <div className="aspect-[21/9] bg-gradient-to-br from-blue-900 to-emerald-900 rounded-3xl flex items-center justify-center text-white/10 font-black text-6xl italic border border-blue-800/20 shadow-2xl">
         STUMPMIC
      </div>

      <div className="prose prose-lg max-w-none text-gray-600 font-sans leading-relaxed space-y-6">
         <p className="font-bold text-xl text-gray-800 italic">
            "In modern cricket, the phase between the 7th and 15th over is where matches are won or lost. It's no longer just about rotating strike."
         </p>
         <p>
            Cricket has always been a game of numbers, but the evolution we're seeing today transcends statistics. Spinners are now opening the bowling, and seamers are using 'cutters' as their primary deliveries in the early overs.
         </p>
         <p>
            The data suggests that teams which maintain a run-rate above 8.5 during the middle-overs without losing more than two wickets have an 82% win probability in standard T20 conditions. We analyze how top-tier teams like India and England are pioneering this approach.
         </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-3xl flex items-center justify-between">
         <div>
            <h3 className="font-bold text-gray-800">Was this article helpful?</h3>
            <p className="text-sm text-gray-500">Your feedback helps us improve our analysis.</p>
         </div>
         <div className="flex gap-4">
            <button className="bg-white border border-gray-200 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-50 hover:border-secondary transition-all">Yes</button>
            <button className="bg-white border border-gray-200 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-red-50 hover:border-red-200 transition-all">No</button>
         </div>
      </div>
    </article>
  );
};

export default NewsDetail;
