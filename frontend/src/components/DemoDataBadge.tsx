import React from 'react';
import { Database, Activity } from 'lucide-react';

interface DemoDataBadgeProps {
  label?: string;
  className?: string;
  pulsing?: boolean;
}

export const DemoDataBadge: React.FC<DemoDataBadgeProps> = ({ 
  label = "Simulated Data", 
  className = "",
  pulsing = true
}) => {
  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-900/40 border border-blue-500/30 text-blue-900 ${className}`}>
      {pulsing ? (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
        </span>
      ) : (
        <Activity size={12} className="text-blue-400" />
      )}
      <span>{label}</span>
    </div>
  );
};
