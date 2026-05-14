import React from 'react';
import { Activity } from 'lucide-react';

const AttendanceTracker: React.FC = () => {
  const attendance = 78; // Dynamic value

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-slate-400 text-sm font-medium">Overall Attendance</p>
          <h2 className="text-4xl font-bold mt-1">{attendance}%</h2>
        </div>
        <div className="p-3 bg-white/10 rounded-xl">
          <Activity className="text-teal-400" size={24} />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs mb-1">
          <span>NMC Requirement</span>
          <span className="text-teal-400">75%</span>
        </div>
        <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${attendance < 75 ? 'bg-rose-500' : 'bg-teal-500'}`}
            style={{ width: `${attendance}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-400 mt-2">
          {attendance < 75 ? '⚠️ Currently below the eligibility threshold.' : '✅ Eligible for final examinations.'}
        </p>
      </div>
    </div>
  );
};

export default AttendanceTracker;