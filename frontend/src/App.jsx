import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import DriversPage from './pages/DriversPage';
import ConstructorsPage from './pages/ConstructorsPage';
import CalendarPage from './pages/CalendarPage';
import { useSocket } from './hooks/useSocket';

// Maps route paths to background CSS classes
const BG_MAP = {
  '/': 'page-bg-dashboard',
  '/drivers': 'page-bg-drivers',
  '/constructors': 'page-bg-constructors',
  '/calendar': 'page-bg-calendar',
};

function PageBackground() {
  const location = useLocation();
  const bgClass = BG_MAP[location.pathname] || 'page-bg-dashboard';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={bgClass}
        className={`page-bg ${bgClass}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    </AnimatePresence>
  );
}

function AppContent({ socket, connected }) {
  return (
    <>
      <PageBackground />
      <div className="page-content">
        <Navbar connected={connected} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">
          <Routes>
            <Route path="/" element={<Dashboard socket={socket} />} />
            <Route path="/drivers" element={<DriversPage socket={socket} />} />
            <Route path="/constructors" element={<ConstructorsPage socket={socket} />} />
            <Route path="/calendar" element={<CalendarPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-f1-border/30 py-6 text-center">
          <div className="text-xs text-f1-muted">
            F1 Dashboard · Data from Jolpica F1 API · Not affiliated with Formula 1
          </div>
        </footer>
      </div>
    </>
  );
}

export default function App() {
  const { socket, connected } = useSocket();

  return (
    <BrowserRouter>
      <div className="min-h-screen dark">
        <AppContent socket={socket} connected={connected} />
      </div>
    </BrowserRouter>
  );
}
