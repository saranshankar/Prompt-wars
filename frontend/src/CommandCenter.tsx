import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, Clock, ShieldAlert } from 'lucide-react';
import axios from 'axios';

interface OccupancyData {
  [zone: string]: number;
}

export default function CommandCenter() {
  const [occupancy, setOccupancy] = useState<OccupancyData>({});
  const [brief, setBrief] = useState<any>(null);
  const [incidentText, setIncidentText] = useState('');
  const [incidents, setIncidents] = useState<any[]>([]);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  useEffect(() => {
    // Connect to WebSocket
    const ws = new WebSocket('ws://localhost:8000/ws');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'occupancy_update') {
        setOccupancy(data.data);
      }
    };
    return () => ws.close();
  }, []);

  useEffect(() => {
    // Fetch initial summary and periodically
    const fetchSummary = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/summarize');
        setBrief(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchSummary();
    const interval = setInterval(fetchSummary, 30000);
    return () => clearInterval(interval);
  }, []);

  const reportIncident = async () => {
    if (!incidentText.trim()) return;
    try {
      const res = await axios.post('http://localhost:8000/api/incident', { description: incidentText });
      setIncidents(prev => [res.data, ...prev]);
      setIncidentText('');
    } catch (e) {
      console.error(e);
    }
  };

  const runSimulation = async () => {
    try {
      const res = await axios.post('http://localhost:8000/api/simulate', { scenario: 'Close Gate 3 for 10 minutes' });
      setSimulationResult(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex-1 bg-slate-950 p-6 overflow-y-auto w-full">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Operations Command Center</h1>
            <p className="text-slate-400">Live Digital Twin & Decision Support</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-900/30 text-emerald-400 px-4 py-2 rounded-lg border border-emerald-800">
            <Activity size={18} />
            <span className="font-medium">System Nominal</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Heatmap & Simulation */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Live Heatmap Mock */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
              <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <Clock size={18} className="text-blue-400" />
                Live Zone Occupancy
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(occupancy).length === 0 && <p className="text-slate-500 text-sm">Waiting for live data...</p>}
                {Object.entries(occupancy).map(([zone, count]) => {
                  let colorClass = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400';
                  if (count > 50) colorClass = 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400';
                  if (count > 75) colorClass = 'bg-red-500/20 border-red-500/50 text-red-400';
                  return (
                    <div key={zone} className={`p-4 rounded-lg border ${colorClass} flex flex-col items-center justify-center transition-colors duration-500`}>
                      <span className="text-xs uppercase font-bold tracking-wider opacity-80 mb-1">{zone.replace('_', ' ')}</span>
                      <span className="text-3xl font-bold">{count}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* What-If Simulator */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
              <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <Activity size={18} className="text-purple-400" />
                Digital Twin Simulator
              </h2>
              <div className="flex gap-4">
                <button onClick={runSimulation} className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Run Scenario: Close Gate 3
                </button>
              </div>
              {simulationResult && (
                <div className="mt-4 p-4 bg-purple-900/20 border border-purple-800/50 rounded-lg">
                  <p className="text-sm font-medium text-purple-300 mb-2">{simulationResult.warning}</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(simulationResult.impacted_zones).map(([z, c]: any) => (
                      <span key={z} className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300">
                        {z}: <span className="text-red-400 font-bold">{c}%</span> projected
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
          </div>

          {/* Right Column: AI Briefs & Incidents */}
          <div className="space-y-6">
            
            {/* Situation Summarizer */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
              <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <AlertTriangle size={18} className="text-yellow-400" />
                AI Situation Brief
              </h2>
              {brief ? (
                <div className="space-y-4">
                  <p className="text-slate-300 text-sm leading-relaxed">{brief.brief}</p>
                  <div className="bg-slate-950 p-3 rounded border border-slate-800">
                    <p className="text-xs text-slate-500 mb-1">Reasoning</p>
                    <p className="text-sm text-slate-400 italic">{brief.reasoning}</p>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs text-slate-500 mb-2">Recommended Action</p>
                    <div className="flex items-center gap-2">
                      <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                        <CheckCircle size={16} /> Approve
                      </button>
                      <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-sm font-medium transition-colors">
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">Generating brief...</p>
              )}
            </div>

            {/* Incident Reporting */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
              <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <ShieldAlert size={18} className="text-red-400" />
                Staff Incident Console
              </h2>
              <div className="space-y-3 mb-4">
                <textarea 
                  value={incidentText}
                  onChange={e => setIncidentText(e.target.value)}
                  placeholder="Describe incident in any language..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 resize-none h-24"
                />
                <button 
                  onClick={reportIncident}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Submit for AI Triage
                </button>
              </div>
              
              <div className="space-y-2">
                {incidents.map((inc, i) => (
                  <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-slate-400 uppercase">{inc.category}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        inc.severity === 'High' ? 'bg-red-900/50 text-red-400' :
                        inc.severity === 'Medium' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-blue-900/50 text-blue-400'
                      }`}>
                        {inc.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300">{inc.summary}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
