import React from 'react';
import { NavLink } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Youtube, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white font-black italic shadow-lg shadow-blue-900/40">SM</div>
              <span className="text-xl font-black text-primary italic tracking-tight">STUMPMIC</span>
            </div>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">
              Your premium destination for real-time cricket scores, elite player analytics, and breaking news.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#1DA1F2] hover:text-white transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#4267B2] hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#E1306C] hover:text-white transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#FF0000] hover:text-white transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="font-black text-gray-800 mb-6 tracking-wide">PLATFORM</h3>
            <ul className="space-y-4">
              <li><NavLink to="/live" className="text-gray-500 hover:text-secondary font-bold transition-colors">Live Scores</NavLink></li>
              <li><NavLink to="/schedule" className="text-gray-500 hover:text-secondary font-bold transition-colors">Match Schedule</NavLink></li>
              <li><NavLink to="/players" className="text-gray-500 hover:text-secondary font-bold transition-colors">Player Rankings</NavLink></li>
              <li><NavLink to="/news" className="text-gray-500 hover:text-secondary font-bold transition-colors">Latest News</NavLink></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="font-black text-gray-800 mb-6 tracking-wide">SUPPORT</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-secondary font-bold transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-500 hover:text-secondary font-bold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-secondary font-bold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-secondary font-bold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black text-gray-800 mb-6 tracking-wide">CONTACT</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-secondary mt-1" size={18} />
                <span className="text-gray-500 font-medium text-sm">123 Cricket Avenue,<br/>Sports District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-secondary" size={18} />
                <span className="text-gray-500 font-medium text-sm">support@stumpmic.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm font-bold">
            &copy; {new Date().getFullYear()} StumpMic. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
