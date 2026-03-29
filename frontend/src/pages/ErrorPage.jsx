import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const ErrorPage = ({ type = '404' }) => {
  const navigate = useNavigate();

  const is404 = type === '404';

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-dark p-8 md:p-12 rounded-[3rem] border border-white/10 text-center max-w-lg w-full shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
        
        <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-500/20">
          <AlertTriangle className="text-red-500" size={40} />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter mb-4">
          {is404 ? '404' : 'ERR'}
        </h1>
        
        <h2 className="text-xl md:text-2xl font-black text-white italic mb-4 uppercase tracking-tight">
          {is404 ? 'Signal Lost in Orbit' : 'System Critical Error'}
        </h2>

        <p className="text-gray-400 font-bold mb-10 leading-relaxed text-sm md:text-base">
          {is404 
            ? "The page you are looking for has been moved to a classified sector or never existed in this transmission cycle."
            : "A fatal error occurred in the core engine. Our automated drones are already deploying a fix."}
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-3 bg-secondary text-primary font-black px-8 py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/10"
          >
            <Home size={20} />
            RETURN BASE
          </button>
          
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white font-black px-8 py-4 rounded-2xl hover:bg-white/10 active:scale-95 transition-all"
          >
            <RefreshCw size={20} />
            RE-SYNC
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 px-6">
          <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em]">StumpMic Recovery Protocol v8.0.1</p>
        </div>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
