import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Trophy, Radio, Newspaper, Users, Award, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Live Scores', path: '/live', icon: <Radio size={18} /> },
    { name: 'Matches', path: '/matches', icon: <Trophy size={18} /> },
    { name: 'News', path: '/news', icon: <Newspaper size={18} /> },
    { name: 'Rankings', path: '/rankings', icon: <Award size={18} /> },
    { name: 'Players', path: '/players', icon: <Users size={18} /> },
  ];

  return (
    <nav className="bg-primary/95 backdrop-blur-md text-white sticky top-0 z-[60] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <motion.div 
                whileHover={{ rotate: 180 }}
                className="bg-secondary p-1.5 rounded-lg shadow-lg shadow-emerald-500/20"
              >
                <Radio className="text-primary" size={24} />
              </motion.div>
              <span className="text-2xl font-black tracking-tighter font-serif italic text-white group-hover:text-secondary transition-colors">StumpMic</span>
            </NavLink>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all ${
                      isActive ? 'bg-white/10 text-secondary' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.icon}
                  {link.name}
                </NavLink>
              ))}
              <div className="w-px h-6 bg-white/10 mx-4"></div>
              <NavLink
                to="/admin"
                className="bg-secondary text-primary px-5 py-2 rounded-full text-sm font-black flex items-center gap-2 hover:bg-emerald-400 hover:scale-105 transition-all shadow-lg shadow-emerald-500/20"
              >
                <ShieldCheck size={18} />
                ADMIN
              </NavLink>
            </div>
          </div>

          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-primary overflow-hidden border-t border-white/5"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-4 py-4 rounded-2xl text-base font-bold transition-all ${
                      isActive ? 'bg-white/10 text-secondary' : 'text-gray-300 hover:bg-white/5'
                    }`
                  }
                >
                  <div className={`${({ isActive }) => isActive ? 'text-secondary' : 'text-gray-400'}`}>
                    {link.icon}
                  </div>
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4">
                <NavLink
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-3 px-4 py-4 rounded-2xl bg-secondary text-primary font-black text-center shadow-lg shadow-emerald-500/10"
                >
                  <ShieldCheck size={20} />
                  ADMIN PANEL
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
