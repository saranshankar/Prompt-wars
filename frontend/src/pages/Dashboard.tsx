import React, { useEffect, useState } from 'react';
import { DemoDataBadge } from '../components/DemoDataBadge';
import { useWebSocket } from '../hooks/useWebSocket';
import { LiveCrowdWidget } from '../components/LiveCrowdWidget';

const Dashboard = () => {
  const { data, status } = useWebSocket('ws://localhost:8000/ws');
  
  const [crowdData, setCrowdData] = useState<any>({});
  const [transportData, setTransportData] = useState<any>({});
  const [opsData, setOpsData] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    if (data) {
      if (data.type === 'crowd_update') {
        setCrowdData(data.data);
      } else if (data.type === 'transport_update') {
        setTransportData(data.data);
      } else if (data.type === 'ops_update') {
        setOpsData(data.data);
      } else if (data.type === 'notification') {
        setAlerts(prev => [data.data, ...prev].slice(0, 5));
      }
    }
  }, [data]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold glow-text">Command Center</h1>
        <div className="flex gap-4 items-center">
          <span className={`text-sm ${status === 'connected' ? 'text-emerald-400' : 'text-red-400'}`}>
            {status === 'connected' ? '● Live' : '○ Disconnected'}
          </span>
          <DemoDataBadge />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 min-h-[300px]">
          <h2 className="text-xl font-bold mb-4 text-blue-900">Crowd Density</h2>
          <div className="space-y-4">
            {Object.entries(crowdData).length === 0 ? (
              <div className="text-gray-900 font-bold">Waiting for data...</div>
            ) : (
              Object.entries(crowdData).map(([zone, density]: [string, any]) => (
                <div key={zone}>
                  <div className="capitalize mb-1 text-sm font-bold text-slate-900">{zone.replace('_', ' ')}</div>
                  <LiveCrowdWidget densityPercent={density} />
                </div>
              ))
            )}
          </div>

        </div>
        <div className="glass-card p-6 min-h-[300px]">
          <h2 className="text-xl font-bold mb-4 text-blue-900">Transport Status</h2>
          <div className="space-y-4">
            {Object.entries(transportData).length === 0 ? (
              <div className="text-gray-900 font-bold">Waiting for data...</div>
            ) : (
              Object.entries(transportData).map(([route, info]: [string, any]) => (
                <div key={route} className="flex flex-col gap-1 p-2 bg-white/5 rounded border border-white/10">
                  <div className="flex justify-between">
                    <span className="font-medium capitalize">{route.replace(/_/g, ' ')}</span>
                    <span className="text-sm">{info.eta_mins} min ETA</span>
                  </div>
                  <span className={`text-xs ${info.status === 'On Time' ? 'text-emerald-400' : 'text-yellow-400'}`}>
                    {info.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="glass-card p-6 min-h-[300px]">
          <h2 className="text-xl font-bold mb-4 text-blue-900">Operations Overview</h2>
          <div className="space-y-4">
            {!opsData ? (
              <div className="text-gray-900 font-bold">Waiting for data...</div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/30 p-4 rounded border border-white/10 text-center">
                  <div className="text-3xl font-bold text-purple-400">{opsData.active_staff}</div>
                  <div className="text-xs text-gray-400 mt-1">Active Staff</div>
                </div>
                <div className="bg-black/30 p-4 rounded border border-white/10 text-center">
                  <div className="text-3xl font-bold text-red-400">{opsData.open_incidents}</div>
                  <div className="text-xs text-gray-400 mt-1">Open Incidents</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="glass-card p-6 mt-6">
        <h2 className="text-xl font-bold mb-4 text-blue-900">Live Alerts & Notifications</h2>
        <div className="space-y-3">
          {alerts.length === 0 ? (
            <div className="p-4 bg-blue-900/20 border border-blue-500/20 rounded-lg text-gray-400">
              No recent alerts.
            </div>
          ) : (
            alerts.map((alert, idx) => (
              <div key={idx} className="p-3 bg-red-900/20 border border-red-500/30 rounded-lg flex gap-3 items-center text-red-100">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                <span>[{alert.channel.toUpperCase()}] {alert.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
