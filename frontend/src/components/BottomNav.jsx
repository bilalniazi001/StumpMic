import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Radio, Newspaper, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const links = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Live', path: '/live', icon: <Radio size={20} /> },
    { name: 'News', path: '/news', icon: <Newspaper size={20} /> },
    { name: 'Rankings', path: '/rankings', icon: <Award size={20} /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] px-4 pb-4">
      <nav className="glass-dark rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 transition-all duration-300 w-full h-full relative ${
                  isActive ? 'text-secondary' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <motion.div
                    animate={isActive ? { scale: 1.2, y: -2 } : { scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {link.icon}
                  </motion.div>
                  <span className="text-[10px] font-black uppercase tracking-tighter">
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="bottom-nav-indicator"
                      className="absolute -top-2 w-1 h-1 bg-secondary rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default BottomNav;
