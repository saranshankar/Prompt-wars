import React, { useState, useEffect } from 'react';
import { DemoDataBadge } from '../components/DemoDataBadge';
import { useWebSocket } from '../hooks/useWebSocket';
import { LiveCrowdWidget } from '../components/LiveCrowdWidget';

const FanMobileApp = () => {
  const [input, setInput] = useState('');
  const { data } = useWebSocket('ws://localhost:8000/ws');
  const [crowdData, setCrowdData] = useState<any>({});

  useEffect(() => {
    if (data && data.type === 'crowd_update') {
      setCrowdData(data.data);
    }
  }, [data]);

  
  return (
    <div className="p-4 md:p-8 flex justify-center">
      <div className="glass-card w-full max-w-md min-h-[700px] flex flex-col relative overflow-hidden border-t-4 border-t-blue-500">
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
          <h1 className="text-xl font-bold text-blue-900">FanFlow AI</h1>
          <DemoDataBadge label="Live Demo" />
        </div>
        
        <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
          {crowdData.gate_1 && (
             <div className="mb-2">
                <LiveCrowdWidget densityPercent={crowdData.gate_1} suggestedRoute="Suggested Route via Gate 2 — 4.5 min" />
             </div>
          )}
          {/* Chat Bubble */}
          <div className="bg-blue-600/20 text-blue-100 p-3 rounded-2xl rounded-tl-none self-start max-w-[80%] border border-blue-500/30">
            Welcome to the Stadium! How can I help you today?
          </div>
        </div>
        
        <div className="p-4 grid grid-cols-2 gap-3 border-t border-white/10 bg-black/20">
          <button className="glass-card py-3 px-2 text-sm text-center hover:bg-white/5 transition-colors">Find My Seat</button>
          <button className="glass-card py-3 px-2 text-sm text-center hover:bg-white/5 transition-colors">Restrooms</button>
          <button className="glass-card py-3 px-2 text-sm text-center hover:bg-white/5 transition-colors">Food & Bev</button>
          <button className="glass-card py-3 px-2 text-sm text-center hover:bg-white/5 transition-colors">Transport</button>
        </div>
        
        <div className="p-4 bg-black/40 border-t border-white/10 flex gap-2">
          <input 
            type="text" 
            placeholder="Ask me anything..." 
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 outline-none focus:border-blue-500/50 text-white placeholder-gray-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition-colors">
            {/* SVG Send Icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FanMobileApp;
