import React from 'react';
import { DemoDataBadge } from '../components/DemoDataBadge';

const StaffApp = () => {
  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-purple-400">Staff Operations</h1>
        <DemoDataBadge />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-purple-300">Active Incidents</h2>
          <div className="space-y-3">
            <div className="p-3 bg-purple-900/20 border border-purple-500/20 rounded-lg flex justify-between">
              <span>Medical issue at Sector 4</span>
              <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">High</span>
            </div>
            <div className="p-3 bg-purple-900/20 border border-purple-500/20 rounded-lg flex justify-between">
              <span>Spill in Concourse A</span>
              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">Low</span>
            </div>
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4 text-purple-300">My Tasks</h2>
          <div className="space-y-3">
            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
              Check turnstile 5 at Gate 2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffApp;
