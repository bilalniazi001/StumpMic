import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Live Scores', path: '/live' },
    { name: 'Matches', path: '/matches' },
    { name: 'News', path: '/news' },
    { name: 'Rankings', path: '/rankings' },
    { name: 'Players', path: '/players' },
  ];

  return (
    <nav className="bg-primary text-white sticky top-0 z-[60]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <span className="text-3xl font-black tracking-tighter text-white uppercase">StumpMic</span>
            </NavLink>
            
            <div className="hidden lg:block">
              <div className="flex items-center space-x-6">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `text-sm font-bold uppercase tracking-wider transition-all hover:text-secondary ${
                        isActive ? 'text-secondary border-b-2 border-secondary pb-1' : 'text-white/80'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <NavLink
              to="/admin"
              className="bg-secondary text-white px-5 py-2 rounded font-bold text-sm hover:bg-opacity-90 transition-all flex items-center gap-2"
            >
              <ShieldCheck size={18} />
              ADMIN
            </NavLink>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-secondary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-primary border-t border-white/10 p-4"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-xl font-bold uppercase text-white hover:text-secondary"
                >
                  {link.name}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-secondary text-white py-3 rounded font-bold text-center"
              >
                ADMIN PANEL
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
