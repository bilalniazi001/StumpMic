import React from 'react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-secondary selection:text-white">
      <Navbar />
      <main className="flex-grow w-full pb-32 md:pb-0">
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
