import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import FanMobileApp from './pages/FanMobileApp';
import StaffApp from './pages/StaffApp';
import PublicKiosk from './pages/PublicKiosk';
import OrganizersView from './pages/OrganizersView';


const Navigation = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? "text-blue-900 font-bold" : "text-slate-600 hover:text-blue-900 font-bold transition-colors";
  
  return (
    <nav className="glass-header sticky top-0 z-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">SP</div>
        <div className="flex flex-col">
          <span className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">StadiumPilot AI</span>
          <span className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">AI-Powered. Fan-Focused. Future-Ready.</span>
        </div>
      </div>
      <div className="flex gap-4 sm:gap-6 text-sm sm:text-base">
        <Link to="/" className={isActive("/")}>Dashboard</Link>
        <Link to="/fan" className={isActive("/fan")}>Fan App</Link>
        <Link to="/staff" className={isActive("/staff")}>Staff App</Link>
        <Link to="/organizers" className={isActive("/organizers")}>Organizers</Link>
        <Link to="/kiosk" className={isActive("/kiosk")}>Public Kiosk</Link>
      </div>
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen text-slate-900">
        <Navigation />
        <main className="max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/fan" element={<FanMobileApp />} />
            <Route path="/staff" element={<StaffApp />} />
            <Route path="/organizers" element={<OrganizersView />} />
            <Route path="/kiosk" element={<PublicKiosk />} />
          </Routes>

        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
