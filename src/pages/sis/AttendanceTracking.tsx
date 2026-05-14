// src/pages/sis/AttendanceTracking.tsx
import React from 'react';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { HeatmapCalendar } from '@/components/charts/HeatmapCalendar'; // Reusable component
import { Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export const AttendanceTracking: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">Attendance Monitoring</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">MBBS Batch 2024-A</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Average Attendance" value="82%" icon={Clock} />
        <StatCard title="Students at Risk" value="14" icon={AlertTriangle} color="amber" />
        <StatCard title="Compliant Students" value="146" icon={CheckCircle} color="emerald" />
      </div>

      <Card title="Attendance Heatmap (Institutional View)" className="p-6">
        <div className="h-80 w-full flex items-center justify-center bg-neutral-50 rounded-lg border border-dashed border-neutral-300">
           {/* Heatmap implementation using Recharts or custom SVG */}
           <p className="text-neutral-500">Attendance Intensity Heatmap Visualization</p>
        </div>
      </Card>

      <Card title="Shortage Alerts" className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="px-6 py-3 font-semibold">Student Name</th>
              <th className="px-6 py-3 font-semibold">Department</th>
              <th className="px-6 py-3 font-semibold">Current %</th>
              <th className="px-6 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {[
              { name: 'Rahul Sharma', dept: 'Anatomy', pct: '71%', status: 'Critical' },
              { name: 'Priya Das', dept: 'Physiology', pct: '74%', status: 'Warning' },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 font-medium">{row.name}</td>
                <td className="px-6 py-4">{row.dept}</td>
                <td className={`px-6 py-4 font-bold ${row.status === 'Critical' ? 'text-danger' : 'text-warning'}`}>{row.pct}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${row.status === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                    {row.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};