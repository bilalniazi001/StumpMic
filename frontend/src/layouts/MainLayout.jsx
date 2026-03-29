import React from 'react';
import Navbar from '../components/Navbar';
import MatchTicker from '../components/MatchTicker';
import BottomNav from '../components/BottomNav';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <MatchTicker />
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-32 md:pb-8">
        {children || <Outlet />}
      </main>
      <div className="hidden md:block">
        <Footer />
      </div>
      <BottomNav />
    </div>
  );
};

export default MainLayout;
