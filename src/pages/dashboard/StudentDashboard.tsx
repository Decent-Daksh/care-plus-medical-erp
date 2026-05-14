// src/pages/dashboard/StudentDashboard.tsx
import React from 'react';
import { StatCard } from '@/components/ui/StatCard';
import { GraduationCap, Clock, BookOpen, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const attendanceData = [
  { subject: 'Anatomy', percentage: 88 },
  { subject: 'Physiology', percentage: 72 },
  { subject: 'Biochemistry', percentage: 95 },
  { subject: 'Community Med', percentage: 80 },
];

export const StudentDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall Attendance" value="84%" icon={Clock} trend={{ value: 2, isUp: true }} />
        <StatCard title="Current CGPA" value="3.8" icon={GraduationCap} color="emerald" />
        <StatCard title="Pending Fees" value="₹45,000" icon={AlertCircle} color="rose" />
        <StatCard title="Library Books" value="3" icon={BookOpen} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Subject-wise Attendance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="percentage" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {[
              { time: '09:00 AM', event: 'Anatomy Lecture', room: 'Hall A' },
              { time: '11:00 AM', event: 'Clinical Posting', room: 'Ward 4' },
              { time: '02:00 PM', event: 'Physiology Practical', room: 'Lab B' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div>
                  <p className="font-medium text-neutral-900">{item.event}</p>
                  <p className="text-sm text-neutral-500">{item.room}</p>
                </div>
                <span className="text-sm font-bold text-primary-600">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};