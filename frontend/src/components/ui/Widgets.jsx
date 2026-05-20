import React from 'react';
import { Award, TrendingUp, BarChart } from 'lucide-react';

export const StatWidget = ({ label, value, trend, icon, color = 'bg-primary' }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-primary transition-all">
    <div className={`${color} text-white p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform`}>
      {React.cloneElement(icon, { size: 24 })}
    </div>
    <div>
      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="flex items-center gap-3">
        <p className="text-2xl font-black text-gray-800">{value}</p>
        {trend && (
          <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
            +{trend}%
          </span>
        )}
      </div>
    </div>
  </div>
);

export const PollWidget = ({ question, options }) => (
  <div className="bg-gradient-to-br from-blue-900 to-blue-950 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
    <div className="relative z-10">
      <div className="flex items-center gap-2 text-secondary mb-4">
        <Award size={18} />
        <span className="text-[10px] font-black uppercase tracking-widest italic">Fan Poll</span>
      </div>
      <h3 className="text-xl font-black leading-tight mb-6">{question}</h3>
      <div className="space-y-3">
        {options.map((opt, i) => (
          <button key={i} className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-left hover:bg-white/10 transition-all font-bold group flex items-center justify-between">
            {opt.label}
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-secondary text-xs">{opt.percent}%</span>
          </button>
        ))}
      </div>
    </div>
    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
  </div>
);
