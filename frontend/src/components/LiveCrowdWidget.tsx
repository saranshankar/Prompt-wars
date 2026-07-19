import React from 'react';

interface LiveCrowdWidgetProps {
  densityPercent: number;
  suggestedRoute?: string;
}

export const LiveCrowdWidget: React.FC<LiveCrowdWidgetProps> = ({ densityPercent, suggestedRoute }) => {
  let statusColor = "text-emerald-400";
  let statusText = "Low";
  let bgColor = "bg-emerald-500";
  
  if (densityPercent > 80) {
    statusColor = "text-red-400";
    statusText = "High";
    bgColor = "bg-red-500";
  } else if (densityPercent > 50) {
    statusColor = "text-yellow-400";
    statusText = "Moderate";
    bgColor = "bg-yellow-500";
  }

  return (
    <div className="glass-card p-4 rounded-xl border border-white/10 relative overflow-hidden">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-slate-300">Live Crowd Status</span>
        <span className={`text-sm font-bold ${statusColor}`}>{statusText}</span>
      </div>
      
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-3 bg-gray-800 rounded-full overflow-hidden border border-white/5">
          <div className={`h-full ${bgColor} transition-all duration-500`} style={{ width: `${densityPercent}%` }}></div>
        </div>
        <span className="text-sm text-slate-400 font-mono w-10 text-right">{densityPercent}%</span>
      </div>
      
      {suggestedRoute && (
        <div className="mt-3 p-2 bg-white/5 rounded-lg border border-white/10 text-sm flex items-start gap-2">
          <span className="text-emerald-400 mt-0.5">↳</span>
          <span className="text-slate-300">{suggestedRoute}</span>
        </div>
      )}
    </div>
  );
};
