import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LiveMatches from './pages/LiveMatches';
import MatchDetails from './pages/MatchDetails';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Rankings from './pages/Rankings';
import Players from './pages/Players';
import PlayerProfile from './pages/PlayerProfile';
import AdminDashboard from './pages/AdminDashboard';
import ManageMatches from './pages/admin/ManageMatches';
import ManagePlayers from './pages/admin/ManagePlayers';
import ManageNews from './pages/admin/ManageNews';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import AdminSettings from './pages/AdminSettings';
import ErrorPage from './pages/ErrorPage';

import ManageRankings from './pages/admin/ManageRankings';
import ManageRecords from './pages/admin/ManageRecords';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes with MainLayout */}
        <Route element={<MainLayoutWrapper />}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
          <Route path="/live" element={<PageWrapper><LiveMatches /></PageWrapper>} />
          <Route path="/matches" element={<PageWrapper><LiveMatches /></PageWrapper>} />
          <Route path="/match/:id" element={<PageWrapper><MatchDetails /></PageWrapper>} />
          <Route path="/news" element={<PageWrapper><News /></PageWrapper>} />
          <Route path="/news/:id" element={<PageWrapper><NewsDetail /></PageWrapper>} />
          <Route path="/rankings" element={<PageWrapper><Rankings /></PageWrapper>} />
          <Route path="/players" element={<PageWrapper><Players /></PageWrapper>} />
          <Route path="/player/:id" element={<PageWrapper><PlayerProfile /></PageWrapper>} />
        </Route>

        {/* Admin Routes - Protected and with AdminLayout */}
        <Route element={<ProtectedRoute adminOnly={true} />}>
          <Route element={<AdminLayoutWrapper />}>
            <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
            <Route path="/admin/matches" element={<PageWrapper><ManageMatches /></PageWrapper>} />
            <Route path="/admin/players" element={<PageWrapper><ManagePlayers /></PageWrapper>} />
            <Route path="/admin/news" element={<PageWrapper><ManageNews /></PageWrapper>} />
            <Route path="/admin/rankings" element={<PageWrapper><ManageRankings /></PageWrapper>} />
            <Route path="/admin/records" element={<PageWrapper><ManageRecords /></PageWrapper>} />
            <Route path="/admin/settings" element={<PageWrapper><AdminSettings /></PageWrapper>} />
          </Route>
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<MainLayoutWrapper><PageWrapper><ErrorPage type="404" /></PageWrapper></MainLayoutWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

const MainLayoutWrapper = () => (
  <MainLayout><Outlet /></MainLayout>
);

const AdminLayoutWrapper = () => (
  <AdminLayout><Outlet /></AdminLayout>
);

export default App;
