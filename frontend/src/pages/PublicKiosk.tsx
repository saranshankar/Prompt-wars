import React from 'react';
import { DemoDataBadge } from '../components/DemoDataBadge';

const PublicKiosk = () => {
  return (
    <div className="p-4 md:p-8 flex justify-center min-h-[calc(100vh-100px)]">
      <div className="glass-card w-full max-w-4xl flex flex-col relative overflow-hidden bg-black/40">
        <div className="p-8 border-b border-white/10 flex justify-between items-center text-center">
          <h1 className="text-4xl font-bold text-emerald-400 w-full">Welcome to the Stadium</h1>
        </div>
        
        <div className="flex-1 p-8 grid grid-cols-2 md:grid-cols-3 gap-6 content-center">
          <button className="glass-card aspect-square flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-3xl">🗺️</span>
            </div>
            <span className="text-xl font-medium">Wayfinding</span>
          </button>
          <button className="glass-card aspect-square flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-3xl">🍔</span>
            </div>
            <span className="text-xl font-medium">Food & Drinks</span>
          </button>
          <button className="glass-card aspect-square flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-3xl">🦽</span>
            </div>
            <span className="text-xl font-medium">Accessibility</span>
          </button>
        </div>
        
        <div className="p-6 bg-emerald-900/20 border-t border-emerald-500/20 flex justify-center items-center gap-4">
          <span className="text-lg">Need help? Ask our GenAI Assistant!</span>
          <DemoDataBadge label="Kiosk Mode" />
        </div>
      </div>
    </div>
  );
};

export default PublicKiosk;
