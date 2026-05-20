import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-dark md:bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/10 md:border-gray-100 w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="bg-secondary/20 inline-flex p-3 rounded-2xl mb-4 group">
            <ShieldCheck className="text-secondary group-hover:scale-110 transition-transform" size={32} />
          </div>
          <h1 className="text-3xl font-black text-white md:text-primary italic tracking-tighter">StumpMic Access</h1>
          <p className="text-gray-400 md:text-gray-500 mt-2 font-bold text-sm">Secure authorization for elite cricket members.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="mb-8 bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-start gap-4 text-sm"
          >
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <span className="font-bold leading-relaxed">{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="email"
                required
                className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 shadow-sm"
                placeholder="admin@stumpmic.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Access Key</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="password"
                required
                className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 shadow-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary text-primary font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/10 disabled:opacity-70 mt-4 h-[60px]"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : 'AUTHORIZE LOGIN'}
          </button>
        </form>

        <p className="text-center mt-10 text-xs text-gray-500 font-black uppercase tracking-widest">
          New member?{' '}
          <NavLink to="/register" className="text-secondary hover:text-emerald-400 underline decoration-2 underline-offset-4">
            Create Identity
          </NavLink>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
