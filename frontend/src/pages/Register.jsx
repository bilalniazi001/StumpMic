import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Mail, Lock, User, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match. Please verify your access key.');
    }

    setLoading(true);
    try {
      await api.post('/auth/register', {
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. System rejected credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-dark md:bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/10 md:border-gray-100 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="bg-primary/50 md:bg-gray-50 inline-flex p-3 rounded-2xl mb-4 text-secondary">
             <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-black text-white md:text-primary italic tracking-tighter">Join the Elite</h1>
          <p className="text-gray-400 md:text-gray-500 mt-2 font-bold text-sm">Synchronize your identity with StumpMic.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-8 bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-start gap-4 text-sm"
          >
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <span className="font-bold">{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Public Alias</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="text"
                required
                className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 text-sm shadow-sm"
                placeholder="STUMP_MASTER_01"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Direct Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="email"
                required
                className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 text-sm shadow-sm"
                placeholder="fan@stumpmic.pro"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Passcode</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={18} />
                <input
                  type="password"
                  required
                  className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 text-sm shadow-sm"
                  placeholder="••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 md:text-gray-700 ml-1 uppercase tracking-widest">Confirm</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white md:group-focus-within:text-primary transition-colors" size={18} />
                <input
                  type="password"
                  required
                  className="w-full bg-white/5 md:bg-gray-50 border border-white/5 md:border-gray-200 text-white md:text-primary rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-secondary transition-all font-bold placeholder:text-gray-600 text-sm shadow-sm"
                  placeholder="••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary text-primary font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/10 disabled:opacity-70 mt-6 h-[60px]"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : 'INITIALIZE IDENTITY'}
          </button>
        </form>

        <p className="text-center mt-8 text-xs text-gray-500 font-black uppercase tracking-widest">
          Established access?{' '}
          <NavLink to="/login" className="text-secondary hover:text-emerald-400 underline decoration-2 underline-offset-4">
            RE-AUTHORIZE
          </NavLink>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
