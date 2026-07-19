import React, { useEffect, useState } from 'react';
import { DemoDataBadge } from '../components/DemoDataBadge';
import { useWebSocket } from '../hooks/useWebSocket';

const OrganizersView = () => {
  const { data, status } = useWebSocket('ws://localhost:8000/ws');
  
  const [opsData, setOpsData] = useState<any>(null);

  useEffect(() => {
    if (data && data.type === 'ops_update') {
      setOpsData(data.data);
    }
  }, [data]);

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-amber-900">Organizers Dashboard</h1>
        <div className="flex items-center gap-4">
           <span className={`text-sm ${status === 'connected' ? 'text-emerald-400' : 'text-red-400'}`}>
            {status === 'connected' ? '● Live' : '○ Disconnected'}
          </span>
          <DemoDataBadge />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 text-amber-900">Executive Summary</h2>
          <div className="space-y-4">
            <div className="p-4 bg-black/30 border border-white/10 rounded-lg">
              <h3 className="text-sm text-slate-400 uppercase tracking-wider mb-2">AI Generated Insight</h3>
              <p className="text-lg">Overall crowd sentiment is positive. Minor congestion expected near Gate 4 post-match due to reduced transport availability.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-black/30 border border-white/10 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-400">85%</div>
                  <div className="text-xs text-slate-400 mt-1">Resource Utilization</div>
               </div>
               <div className="p-4 bg-black/30 border border-white/10 rounded-lg text-center">
                  <div className="text-3xl font-bold text-emerald-400">92%</div>
                  <div className="text-xs text-slate-400 mt-1">Schedule Adherence</div>
               </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4 text-amber-900">Decision Support</h2>
          <div className="space-y-3">
             <div className="p-4 bg-blue-900/20 border border-blue-500/20 rounded-lg">
                <div className="font-bold text-blue-900 mb-1">Recommendation: Reroute Staff</div>
                <p className="text-sm text-slate-300">Move 5 cleaning staff from Sector 2 to Sector 4 due to expected crowd flow.</p>
                <div className="mt-3 flex gap-2">
                   <button className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-sm rounded">Approve</button>
                   <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-sm rounded">Dismiss</button>
                </div>
             </div>
             <div className="p-4 bg-purple-900/20 border border-purple-500/20 rounded-lg">
                <div className="font-bold text-purple-900 mb-1">Recommendation: Open Gate 5 early</div>
                <p className="text-sm text-slate-300">Transport simulator indicates early arrivals on Route C.</p>
                <div className="mt-3 flex gap-2">
                   <button className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-sm rounded">Approve</button>
                   <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-sm rounded">Dismiss</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizersView;
